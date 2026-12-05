package com.hakem.habits

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

/** بيشتغل وقت الفحص، ومنتصف الليل، وبعد إعادة التشغيل، وعند تغيير الوقت. */
class SyncReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent?) {
        LockManager.sync(context)
    }
}
