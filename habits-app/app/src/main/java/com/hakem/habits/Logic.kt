package com.hakem.habits

import java.time.LocalDate

/** منطق الحساب فقط، من غير أي اعتماد على أندرويد (عشان يتجرب بسهولة). */
object Logic {
    const val GOAL_DAYS = 21

    fun doneCount(progress: Map<String, Int>, habits: List<Habit>): Int =
        habits.count { (progress[it.id] ?: 0) >= it.target }

    /** أقل عدد عادات لازم يتنجز عشان اليوم يعدّي = 80% مقرّبة لفوق. */
    fun requiredCount(total: Int): Int = (total * 4 + 4) / 5

    fun passes(progress: Map<String, Int>, habits: List<Habit>): Boolean =
        doneCount(progress, habits) >= requiredCount(habits.size)

    /**
     * عدد الأيام المتتالية الناجحة قبل النهاردة.
     * أي يوم فاضي أو أقل من 80% بيكسر السلسلة (يعني الرجوع للأول).
     * الأيام قبل تاريخ أول استخدام مش بتتحسب.
     */
    fun completedStreak(
        today: LocalDate,
        start: LocalDate,
        habits: List<Habit>,
        load: (LocalDate) -> Map<String, Int>,
    ): Int {
        var n = 0
        var d = today.minusDays(1)
        while (!d.isBefore(start) && passes(load(d), habits)) {
            n++
            d = d.minusDays(1)
        }
        return n
    }
}
