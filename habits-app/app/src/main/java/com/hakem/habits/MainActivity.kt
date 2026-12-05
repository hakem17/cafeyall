package com.hakem.habits

import android.app.Activity
import android.app.ActivityManager
import android.app.AlertDialog
import android.app.NotificationManager
import android.app.TimePickerDialog
import android.content.Intent
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.net.Uri
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.widget.Button
import android.widget.CheckBox
import android.widget.LinearLayout
import android.widget.ProgressBar
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast
import java.lang.ref.WeakReference
import java.time.LocalDate
import kotlin.math.max
import kotlin.math.min

class MainActivity : Activity() {

    companion object {
        var instance: WeakReference<MainActivity>? = null

        private const val GREEN = 0xFF2E7D32.toInt()
        private const val RED = 0xFFC62828.toInt()
        private const val GRAY = 0xFF757575.toInt()
        private const val DARK = 0xFF212121.toInt()
        private const val BG = 0xFFF2F4F3.toInt()
        private const val ADB_CMD = "adb shell dpm set-device-owner com.hakem.habits/.AdminReceiver"
    }

    private lateinit var store: Store
    private lateinit var scroll: ScrollView
    private lateinit var content: LinearLayout
    private val handler = Handler(Looper.getMainLooper())
    private var shownDate: LocalDate = LocalDate.now()
    private var shownLocked = false

    private val tick = object : Runnable {
        override fun run() {
            // بيتأكد كل شوية: عدّى ميعاد الفحص؟ اليوم اتغيّر؟
            if (LocalDate.now() != shownDate || LockManager.shouldBeLocked(this@MainActivity) != shownLocked) {
                render()
            }
            applyLock()
            handler.postDelayed(this, 15_000)
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        instance = WeakReference(this)
        store = Store(this)
        store.startDate()
        scroll = ScrollView(this).apply {
            layoutDirection = View.LAYOUT_DIRECTION_RTL
            setBackgroundColor(BG)
        }
        content = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(16.dp(), 28.dp(), 16.dp(), 32.dp())
        }
        scroll.addView(content)
        setContentView(scroll)
    }

    override fun onResume() {
        super.onResume()
        getSystemService(NotificationManager::class.java)?.cancel(1)
        LockManager.scheduleAlarms(this)
        render()
        applyLock()
        handler.postDelayed(tick, 15_000)
    }

    override fun onPause() {
        handler.removeCallbacks(tick)
        super.onPause()
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        render()
        applyLock()
    }

    // زر الرجوع مقفول وقت القفل
    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (!LockManager.shouldBeLocked(this)) super.onBackPressed()
    }

    /** بيتنادى من SyncReceiver بعد تغيير الحالة. */
    fun refreshLockState() {
        render()
        applyLock()
    }

    private fun applyLock() {
        val inLock = getSystemService(ActivityManager::class.java).lockTaskModeState !=
            ActivityManager.LOCK_TASK_MODE_NONE
        if (LockManager.shouldBeLocked(this)) {
            if (LockManager.enable(this) && !inLock) {
                try { startLockTask() } catch (e: Exception) {}
            }
        } else {
            LockManager.disable(this)
            if (inLock) {
                try { stopLockTask() } catch (e: Exception) {}
            }
        }
    }

    private fun update(today: LocalDate, habit: Habit, count: Int) {
        store.setCount(today, habit.id, count)
        render()
        applyLock()
    }

    // ---------------------------------------------------------------- UI

    private fun render() {
        val y = scroll.scrollY
        val today = LocalDate.now()
        shownDate = today
        val habits = Habits.all
        val progress = store.load(today)
        val done = Logic.doneCount(progress, habits)
        val need = Logic.requiredCount(habits.size)
        val passes = done >= need
        val completed = Logic.completedStreak(today, store.startDate(), habits) { store.load(it) }
        val streak = completed + if (passes) 1 else 0
        val locked = LockManager.shouldBeLocked(this)
        shownLocked = locked

        content.removeAllViews()

        content.addView(tv("عاداتي اليومية", 26f, true, DARK))
        content.addView(tv(today.toString(), 14f, false, GRAY).apply { setPadding(0, 0, 0, 12.dp()) })

        if (!LockManager.isDeviceOwner(this)) {
            content.addView(
                card(0xFFFFF3E0.toInt()).apply {
                    addView(tv("⚠️ القفل الكامل مش مفعّل", 16f, true, 0xFFE65100.toInt()))
                    addView(tv("وصّل الموبايل بالكمبيوتر ونفّذ الأمر ده مرة واحدة:", 13f, false, DARK))
                    addView(tv(ADB_CMD, 12f, false, DARK).apply { setTextIsSelectable(true) })
                },
            )
        }

        if (locked) {
            content.addView(
                card(0xFFFFEBEE.toInt()).apply {
                    addView(tv("🔒 الموبايل مقفول لحد 11:59 مساءً", 18f, true, RED))
                    addView(
                        tv(
                            "أنجزت $done من ${habits.size}. محتاج ${need - done} عادة كمان عشان يتفتح.",
                            14f, false, DARK,
                        ),
                    )
                    addView(
                        row().apply {
                            addView(btn("Slack") { openSlack() }, weighted())
                            addView(btn("الاتصال") { openDialer() }, weighted())
                        },
                    )
                },
            )
        }

        // بطاقة السلسلة
        content.addView(
            card().apply {
                val title = if (streak >= Logic.GOAL_DAYS) {
                    "🎉 مبروك! أتممت ${Logic.GOAL_DAYS} يوم، والسلسلة دلوقتي $streak يوم"
                } else {
                    "اليوم ${completed + 1} من ${Logic.GOAL_DAYS}"
                }
                addView(tv(title, 20f, true, GREEN))
                addView(dots(min(streak, Logic.GOAL_DAYS)))
                addView(
                    ProgressBar(this@MainActivity, null, android.R.attr.progressBarStyleHorizontal).apply {
                        this.max = habits.size
                        this.progress = done
                    },
                )
                addView(
                    tv(
                        "$done / ${habits.size} عادة  (لازم $need على الأقل = 80%)" +
                            if (passes) "  ✓ اليوم عدّى" else "",
                        14f, false, if (passes) GREEN else DARK,
                    ),
                )
                if (!passes && completed > 0) {
                    addView(tv("لو خلص اليوم قبل الـ 80% السلسلة هترجع لليوم 1", 12f, false, RED))
                }
            },
        )

        // العادات مجمّعة بالأقسام
        var lastSection = ""
        for (h in habits) {
            if (h.section != lastSection) {
                lastSection = h.section
                content.addView(tv(h.section, 15f, true, GRAY).apply { setPadding(4.dp(), 10.dp(), 0, 6.dp()) })
            }
            content.addView(habitRow(h, today, progress[h.id] ?: 0))
        }

        // الإعدادات
        content.addView(tv("الإعدادات", 15f, true, GRAY).apply { setPadding(4.dp(), 16.dp(), 0, 6.dp()) })
        content.addView(
            card().apply {
                val m = store.checkMinutes
                addView(tv("ساعة الفحص: ${fmt(m)}", 16f, true, DARK))
                store.pendingCheck()?.let {
                    addView(tv("هتتغير لـ ${fmt(it)} من بكرة", 13f, false, GRAY))
                }
                addView(
                    btn("تغيير ساعة الفحص (من بكرة)") {
                        TimePickerDialog(
                            this@MainActivity,
                            { _, h, mm ->
                                store.setCheckFromTomorrow(h * 60 + mm)
                                render()
                            },
                            m / 60, m % 60, true,
                        ).show()
                    },
                )
                if (LockManager.isDeviceOwner(this@MainActivity)) {
                    addView(btn("إلغاء صلاحيات القفل") { confirmReleaseOwner() })
                }
            },
        )

        scroll.post { scroll.scrollTo(0, y) }
    }

    private fun habitRow(h: Habit, today: LocalDate, count: Int): View {
        val c = card()
        val done = count >= h.target
        if (h.target == 1) {
            c.addView(
                CheckBox(this).apply {
                    text = h.title
                    textSize = 17f
                    setTextColor(DARK)
                    isChecked = done
                    setOnCheckedChangeListener { _, on -> update(today, h, if (on) 1 else 0) }
                },
            )
            if (h.hint.isNotEmpty()) c.addView(tv(h.hint, 13f, false, GRAY))
        } else {
            c.addView(tv(h.title, 17f, true, DARK))
            if (h.hint.isNotEmpty()) c.addView(tv(h.hint, 13f, false, GRAY))
            c.addView(tv("$count / ${h.target}" + if (done) "  ✓" else "", 22f, true, if (done) GREEN else DARK))
            val steps = when {
                h.target >= 1000 -> listOf(1, 10, 100)
                h.target >= 100 -> listOf(1, 10)
                else -> listOf(1)
            }
            c.addView(
                row().apply {
                    addView(btn("−1") { update(today, h, max(0, count - 1)) }, weighted())
                    for (s in steps) addView(btn("+$s") { update(today, h, count + s) }, weighted())
                    addView(btn("تم ✓") { update(today, h, h.target) }, weighted())
                },
            )
        }
        return c
    }

    private fun confirmReleaseOwner() {
        if (LockManager.shouldBeLocked(this)) {
            Toast.makeText(this, "مينفعش وأنت مقفول", Toast.LENGTH_SHORT).show()
            return
        }
        AlertDialog.Builder(this)
            .setTitle("إلغاء صلاحيات القفل؟")
            .setMessage("التطبيق هيبطّل يقدر يقفل الموبايل، وتقدر تمسحه بعدها عادي.")
            .setPositiveButton("إلغاء الصلاحيات") { _, _ ->
                try {
                    LockManager.disable(this)
                    @Suppress("DEPRECATION")
                    getSystemService(android.app.admin.DevicePolicyManager::class.java)
                        .clearDeviceOwnerApp(packageName)
                } catch (e: Exception) {
                    Toast.makeText(this, "تعذّر: ${e.message}", Toast.LENGTH_LONG).show()
                }
                render()
            }
            .setNegativeButton("رجوع", null)
            .show()
    }

    private fun openSlack() {
        val i = packageManager.getLaunchIntentForPackage(LockManager.SLACK_PACKAGE)
        if (i == null) {
            Toast.makeText(this, "Slack مش متسطّب", Toast.LENGTH_SHORT).show()
        } else {
            startActivity(i)
        }
    }

    private fun openDialer() {
        try {
            startActivity(Intent(Intent.ACTION_DIAL, Uri.parse("tel:")))
        } catch (e: Exception) {
            Toast.makeText(this, "تعذّر فتح الاتصال", Toast.LENGTH_SHORT).show()
        }
    }

    // ---------------------------------------------------------------- helpers

    private fun fmt(minutes: Int) = String.format("%02d:%02d", minutes / 60, minutes % 60)

    private fun Int.dp() = (this * resources.displayMetrics.density).toInt()

    private fun tv(s: String, size: Float, bold: Boolean, color: Int) = TextView(this).apply {
        text = s
        textSize = size
        setTextColor(color)
        if (bold) setTypeface(typeface, Typeface.BOLD)
    }

    private fun btn(label: String, onClick: () -> Unit) = Button(this).apply {
        text = label
        isAllCaps = false
        minWidth = 0
        minimumWidth = 0
        setOnClickListener { onClick() }
    }

    private fun row() = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }

    private fun weighted() = LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f)

    private fun card(bg: Int = Color.WHITE) = LinearLayout(this).apply {
        orientation = LinearLayout.VERTICAL
        background = GradientDrawable().apply {
            setColor(bg)
            cornerRadius = 16.dp().toFloat()
        }
        setPadding(14.dp(), 12.dp(), 14.dp(), 12.dp())
        layoutParams = LinearLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT,
        ).apply { setMargins(0, 0, 0, 10.dp()) }
    }

    private fun dots(filled: Int) = LinearLayout(this).apply {
        orientation = LinearLayout.HORIZONTAL
        gravity = Gravity.CENTER
        setPadding(0, 10.dp(), 0, 10.dp())
        for (i in 0 until Logic.GOAL_DAYS) {
            val d = View(this@MainActivity).apply {
                background = GradientDrawable().apply {
                    shape = GradientDrawable.OVAL
                    setColor(if (i < filled) GREEN else 0xFFDDDDDD.toInt())
                }
            }
            addView(d, LinearLayout.LayoutParams(10.dp(), 10.dp()).apply { setMargins(2.dp(), 0, 2.dp(), 0) })
        }
    }
}
