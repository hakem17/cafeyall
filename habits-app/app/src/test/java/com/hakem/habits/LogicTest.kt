package com.hakem.habits

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import java.time.LocalDate

class LogicTest {
    private val habits = Habits.all

    private fun full(): Map<String, Int> = habits.associate { it.id to it.target }

    /** يوم فيه أول n عادة منجزة. */
    private fun partial(n: Int): Map<String, Int> =
        habits.take(n).associate { it.id to it.target }

    @Test
    fun requiredCountRoundsUpTo80Percent() {
        assertEquals(15, Logic.requiredCount(18)) // 14.4 -> 15
        assertEquals(4, Logic.requiredCount(5))
        assertEquals(8, Logic.requiredCount(10))
        assertEquals(1, Logic.requiredCount(1))
    }

    @Test
    fun habitsListHasEighteenWithUniqueIds() {
        assertEquals(18, habits.size)
        assertEquals(habits.size, habits.map { it.id }.toSet().size)
    }

    @Test
    fun passesAtExactlyThreshold() {
        val need = Logic.requiredCount(habits.size)
        assertTrue(Logic.passes(partial(need), habits))
        assertFalse(Logic.passes(partial(need - 1), habits))
    }

    @Test
    fun counterHabitNeedsFullTarget() {
        val p = full().toMutableMap()
        p["istighfar"] = 999
        // 17 من 18 لسه أكتر من 80%
        assertEquals(17, Logic.doneCount(p, habits))
        assertTrue(Logic.passes(p, habits))
    }

    @Test
    fun streakCountsConsecutivePassedDays() {
        val today = LocalDate.of(2026, 12, 10)
        val days = mapOf(
            today.minusDays(1) to full(),
            today.minusDays(2) to full(),
            today.minusDays(3) to full(),
            today.minusDays(4) to partial(5), // فشل
            today.minusDays(5) to full(),
        )
        val n = Logic.completedStreak(today, today.minusDays(10), habits) { days[it] ?: emptyMap() }
        assertEquals(3, n)
    }

    @Test
    fun missingDayResetsStreak() {
        val today = LocalDate.of(2026, 12, 10)
        val days = mapOf(
            today.minusDays(2) to full(),
            today.minusDays(3) to full(),
        ) // أمس فاضي
        val n = Logic.completedStreak(today, today.minusDays(10), habits) { days[it] ?: emptyMap() }
        assertEquals(0, n)
    }

    @Test
    fun daysBeforeStartDoNotCount() {
        val today = LocalDate.of(2026, 12, 10)
        val start = today.minusDays(3)
        val n = Logic.completedStreak(today, start, habits) { full() }
        assertEquals(3, n)
        assertEquals(0, Logic.completedStreak(today, today, habits) { full() })
    }

    @Test
    fun streakKeepsCountingPast21() {
        val today = LocalDate.of(2026, 12, 31)
        val n = Logic.completedStreak(today, today.minusDays(40), habits) { full() }
        assertEquals(40, n)
    }
}
