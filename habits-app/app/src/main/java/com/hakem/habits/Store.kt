package com.hakem.habits

import android.content.Context
import org.json.JSONObject
import java.time.LocalDate

class Store(ctx: Context) {
    private val sp = ctx.applicationContext.getSharedPreferences("habits", Context.MODE_PRIVATE)

    /** تاريخ أول استخدام، بيتسجل أول مرة بس. */
    fun startDate(): LocalDate {
        val s = sp.getString("start", null)
        if (s != null) return LocalDate.parse(s)
        val today = LocalDate.now()
        sp.edit().putString("start", today.toString()).commit()
        return today
    }

    fun load(day: LocalDate): Map<String, Int> {
        val s = sp.getString("day_$day", null) ?: return emptyMap()
        val o = JSONObject(s)
        val out = HashMap<String, Int>()
        for (k in o.keys()) out[k] = o.getInt(k)
        return out
    }

    fun setCount(day: LocalDate, habitId: String, count: Int) {
        val o = JSONObject(sp.getString("day_$day", null) ?: "{}")
        o.put(habitId, count)
        sp.edit().putString("day_$day", o.toString()).commit()
    }

    /** ساعة الفحص بالدقايق من بداية اليوم. الافتراضي 8 مساء. */
    val checkMinutes: Int
        get() {
            applyPendingCheck()
            return sp.getInt("check", 20 * 60)
        }

    /** تغيير ساعة الفحص بيسري من بكرة عشان محدش يأجّل الفحص في نفس اليوم. */
    fun setCheckFromTomorrow(minutes: Int) {
        sp.edit()
            .putInt("pending_check", minutes)
            .putString("pending_from", LocalDate.now().plusDays(1).toString())
            .commit()
    }

    fun pendingCheck(): Int? {
        applyPendingCheck()
        return if (sp.getString("pending_from", null) != null) sp.getInt("pending_check", 20 * 60) else null
    }

    private fun applyPendingCheck() {
        val from = sp.getString("pending_from", null) ?: return
        if (!LocalDate.now().isBefore(LocalDate.parse(from))) {
            sp.edit()
                .putInt("check", sp.getInt("pending_check", 20 * 60))
                .remove("pending_from")
                .remove("pending_check")
                .commit()
        }
    }
}
