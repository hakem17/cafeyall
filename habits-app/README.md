# عاداتي: تطبيق العادات اليومية (أندرويد)

## الفكرة
- عادات يومية، واليوم من 12:00 صباحًا لـ 11:59 مساءً.
- عدّاد **21 يوم**. أي يوم تحت **80%** (أو فاضي) السلسلة ترجع لليوم 1.
- بعد اليوم 21 يظهر "مبروك" والعدّ يكمّل.
- عند **ساعة الفحص** (الافتراضي 8 مساءً): لو المنجز أقل من 80% الموبايل يتقفل لحد 11:59 مساءً.
  - المسموح وقت القفل: التطبيق، Slack، والاتصال فقط.
  - القفل ينفك لوحده أول ما توصل 80%، أو مع بداية اليوم الجديد.
- ساعة الفحص تتغير من الإعدادات، والتغيير يسري **من بكرة** (عشان محدش يأجّل الفحص).

## العادات
معرّفة في `app/src/main/java/com/hakem/habits/Habits.kt`. تضيف أو تشيل أو تغيّر العدد من هناك،
والتطبيق يحسب الـ 80% تلقائي. حاليًا 18 عادة، فالمطلوب 15 على الأقل.
العادة اللي `target` بتاعها أكبر من 1 تظهر كعدّاد (مثلا الاستغفار 1000).

## التثبيت
1. حمّل `app-debug.apk` من تبويب **Actions** في GitHub (آخر run ناجح، قسم Artifacts).
2. على الموبايل: فعّل **Developer options** و **USB debugging**.
3. **امسح أي حسابات** مؤقتًا (Google، وSamsung أو Xiaomi لو موجودة). أندرويد بيرفض تفعيل Device Owner وفيه حسابات. تقدر ترجّعها بعد الخطوة 5.
4. وصّل الموبايل بالكمبيوتر ونفّذ:
   ```
   adb install app-debug.apk
   adb shell dpm set-device-owner com.hakem.habits/.AdminReceiver
   ```
5. أوامر مساعدة عشان القفل يشتغل في وقته بدقة:
   ```
   adb shell appops set com.hakem.habits SYSTEM_ALERT_WINDOW allow
   adb shell appops set com.hakem.habits SCHEDULE_EXACT_ALARM allow
   adb shell pm grant com.hakem.habits android.permission.POST_NOTIFICATIONS
   adb shell dumpsys deviceidle whitelist +com.hakem.habits
   ```
6. افتح التطبيق. لو التحذير البرتقالي اختفى يبقى القفل الكامل شغال.

> على شاومي/أوبو/ريلمي: فعّل كمان "Autostart" و"No battery restrictions" للتطبيق.

## الخروج في الطوارئ
- الاتصال شغّال دايمًا.
- القفل أقصاه لحد 11:59 مساءً.
- من الإعدادات: **إلغاء صلاحيات القفل** (مش بيشتغل وقت القفل) وبعدها تمسح التطبيق عادي.
- ممكن Safe Mode يتخطى القفل، ومفيش حل برمجي يمنع ده.

## البناء
GitHub Actions بيبني ويجرّب الاختبارات تلقائيًا. محليًا:
```
./gradlew testDebugUnitTest assembleDebug
```
