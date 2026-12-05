package com.hakem.habits

/**
 * target = 1  -> عادة تتعلّم بعلامة صح.
 * target > 1  -> عدّاد (مثلا 100 صلاة على النبي).
 * العادة بتتحسب "منجزة" لما العدد يوصل للـ target.
 */
data class Habit(
    val id: String,
    val title: String,
    val section: String,
    val hint: String = "",
    val target: Int = 1,
)

object Habits {
    private const val PRAYERS = "الصلوات"
    private const val WIRD = "الأوراد"
    private const val ADHKAR = "الأذكار"
    private const val COUNTERS = "الأذكار المعدودة"
    private const val SLEEP = "قبل النوم"
    private const val AVOID = "الامتناع"

    // عدّل القايمة دي براحتك: أي عادة تتضاف/تتشال/يتغير عددها والتطبيق يحسب 80% تلقائي.
    val all: List<Habit> = listOf(
        Habit("fajr", "صلاة الفجر وسنتها في وقتها", PRAYERS),
        Habit("dhuhr", "صلاة الظهر وسننها في وقتها", PRAYERS),
        Habit("asr", "صلاة العصر في وقتها", PRAYERS),
        Habit("maghrib", "صلاة المغرب وسنتها في وقتها", PRAYERS),
        Habit("isha", "صلاة العشاء وسنتها في وقتها", PRAYERS),
        Habit("duha", "صلاة الضحى", PRAYERS),
        Habit(
            "qiyam", "قيام الليل", PRAYERS,
            hint = "بعد 12 منتصف الليل وقبل الفجر، وبتتحسب في نفس اليوم",
        ),

        Habit("quran", "ورد يومي من القرآن", WIRD),

        Habit("adhkar_morning", "أذكار الصباح", ADHKAR),
        Habit("adhkar_evening", "أذكار المساء", ADHKAR),
        Habit("adhkar_prayer", "أذكار بعد الصلاة", ADHKAR),

        Habit("salat_nabi", "الصلاة على النبي ﷺ", COUNTERS, target = 100),
        Habit("hawqala", "لا حول ولا قوة إلا بالله", COUNTERS, target = 100),
        Habit(
            "baqiyat", "الباقيات الصالحات", COUNTERS,
            hint = "سبحان الله، والحمد لله، والله أكبر (100 في المجموع)", target = 100,
        ),
        Habit("istighfar", "الاستغفار", COUNTERS, target = 1000),
        Habit("ikhlas", "سورة الإخلاص", COUNTERS, target = 3),

        Habit("sleep", "سورة الملك وآخر آيتين من البقرة", SLEEP),

        Habit("avoid", "الامتناع عن العادة السرية", AVOID),
    )
}
