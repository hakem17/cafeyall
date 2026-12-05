package com.hakem.habits

import android.app.AlarmManager
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.admin.DevicePolicyManager
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.net.Uri
import android.os.Build
import android.telecom.TelecomManager
import java.time.LocalDateTime
import java.time.ZoneId

/**
 * القفل بيتم عن طريق Lock Task Mode (محتاج التطبيق يكون Device Owner).
 *
 * الحالة المطلوبة بتتحسب دايما من البيانات (مش من متغيّر محفوظ):
 *   مقفول = الساعة عدّت ساعة الفحص  و  عادات النهاردة أقل من 80%
 * وبتنتهي لوحدها مع بداية اليوم الجديد أو أول ما توصل 80%.
 */
object LockManager {
    const val SLACK_PACKAGE = "com.Slack"
    const val ACTION_SYNC = "com.hakem.habits.SYNC"
    private const val CHANNEL_ID = "lock"
    private const val NOTIF_ID = 1

    private fun dpm(ctx: Context) = ctx.getSystemService(DevicePolicyManager::class.java)
    private fun admin(ctx: Context) = ComponentName(ctx, AdminReceiver::class.java)

    fun isDeviceOwner(ctx: Context): Boolean = dpm(ctx).isDeviceOwnerApp(ctx.packageName)

    fun shouldBeLocked(ctx: Context, now: LocalDateTime = LocalDateTime.now()): Boolean {
        val store = Store(ctx)
        if (now.hour * 60 + now.minute < store.checkMinutes) return false
        return !Logic.passes(store.load(now.toLocalDate()), Habits.all)
    }

    /** التطبيقات المسموحة وقت القفل: تطبيقنا + Slack + الاتصال. */
    private fun allowedPackages(ctx: Context): Array<String> {
        val set = linkedSetOf(ctx.packageName, SLACK_PACKAGE)
        ctx.getSystemService(TelecomManager::class.java)?.defaultDialerPackage?.let { set.add(it) }
        val dial = Intent(Intent.ACTION_DIAL, Uri.parse("tel:"))
        ctx.packageManager.queryIntentActivities(dial, 0).forEach { set.add(it.activityInfo.packageName) }
        // أشهر حزم الاتصال/شاشة المكالمة الواردة على الأجهزة المختلفة
        set.addAll(
            listOf(
                "com.android.phone",
                "com.android.server.telecom",
                "com.android.incallui",
                "com.android.dialer",
                "com.google.android.dialer",
                "com.samsung.android.dialer",
                "com.samsung.android.incallui",
            ),
        )
        return set.toTypedArray()
    }

    /** يجهّز صلاحيات القفل. بيرجّع false لو التطبيق مش Device Owner. */
    fun enable(ctx: Context): Boolean {
        if (!isDeviceOwner(ctx)) return false
        val d = dpm(ctx)
        val a = admin(ctx)
        d.setLockTaskPackages(a, allowedPackages(ctx))
        if (Build.VERSION.SDK_INT >= 28) {
            d.setLockTaskFeatures(a, DevicePolicyManager.LOCK_TASK_FEATURE_SYSTEM_INFO)
        }
        // لو الموبايل اتعمله ريستارت وقت القفل، يرجع يفتح على التطبيق مباشرة
        val home = IntentFilter(Intent.ACTION_MAIN).apply {
            addCategory(Intent.CATEGORY_HOME)
            addCategory(Intent.CATEGORY_DEFAULT)
        }
        d.addPersistentPreferredActivity(a, home, ComponentName(ctx, MainActivity::class.java))
        return true
    }

    /** يفك القفل: شيل التطبيقات من القايمة المسموحة فالنظام يطلّع الموبايل من وضع القفل. */
    fun disable(ctx: Context) {
        if (!isDeviceOwner(ctx)) return
        val d = dpm(ctx)
        val a = admin(ctx)
        d.clearPackagePersistentPreferredActivities(a, ctx.packageName)
        d.setLockTaskPackages(a, emptyArray())
    }

    /** بيتنادى من المنبّهات: يحدّث الحالة ويظهر التطبيق لو لازم يتقفل. */
    fun sync(ctx: Context) {
        scheduleAlarms(ctx)
        if (shouldBeLocked(ctx)) {
            if (enable(ctx)) bringToFront(ctx)
        } else {
            disable(ctx)
            MainActivity.instance?.get()?.let { act -> act.runOnUiThread { act.refreshLockState() } }
            ctx.getSystemService(NotificationManager::class.java)?.cancel(NOTIF_ID)
        }
    }

    private fun bringToFront(ctx: Context) {
        val i = Intent(ctx, MainActivity::class.java)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP)
        try {
            ctx.startActivity(i)
        } catch (e: Exception) {
            // لو النظام منع الفتح من الخلفية، الإشعار الكامل الشاشة تحت هو البديل
        }
        val nm = ctx.getSystemService(NotificationManager::class.java) ?: return
        nm.createNotificationChannel(
            NotificationChannel(CHANNEL_ID, "القفل", NotificationManager.IMPORTANCE_HIGH),
        )
        val pi = PendingIntent.getActivity(
            ctx, 9, i, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
        )
        val n = Notification.Builder(ctx, CHANNEL_ID)
            .setSmallIcon(android.R.drawable.ic_lock_lock)
            .setContentTitle("حان وقت الفحص")
            .setContentText("عادات النهاردة أقل من 80%. افتح التطبيق وكمّل.")
            .setFullScreenIntent(pi, true)
            .setContentIntent(pi)
            .setAutoCancel(true)
            .build()
        nm.notify(NOTIF_ID, n)
    }

    /** منبّهين: واحد عند ساعة الفحص وواحد عند منتصف الليل. */
    fun scheduleAlarms(ctx: Context) {
        val now = LocalDateTime.now()
        val m = Store(ctx).checkMinutes
        setAlarm(ctx, 1, nextAt(now, m / 60, m % 60))
        setAlarm(ctx, 2, nextAt(now, 0, 0))
    }

    private fun nextAt(now: LocalDateTime, hour: Int, minute: Int): LocalDateTime {
        var t = now.toLocalDate().atTime(hour, minute)
        if (!t.isAfter(now)) t = t.plusDays(1)
        return t
    }

    private fun setAlarm(ctx: Context, code: Int, at: LocalDateTime) {
        val am = ctx.getSystemService(AlarmManager::class.java)
        val pi = PendingIntent.getBroadcast(
            ctx, code,
            Intent(ctx, SyncReceiver::class.java).setAction(ACTION_SYNC),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
        )
        val ms = at.atZone(ZoneId.systemDefault()).toInstant().toEpochMilli()
        if (Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms()) {
            am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, ms, pi)
        } else {
            am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, ms, pi)
        }
    }
}
