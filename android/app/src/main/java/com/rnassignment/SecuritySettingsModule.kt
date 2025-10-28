package com.rnassignment

import android.content.Intent
import android.provider.Settings
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class SecuritySettingsModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "SecuritySettings"
    }

    @ReactMethod
    fun openSecuritySettings() {
        val intent = Intent().apply {
            action = Settings.ACTION_SECURITY_SETTINGS
            flags = Intent.FLAG_ACTIVITY_NEW_TASK
        }

        try {
            reactApplicationContext.startActivity(intent)
        } catch (e: Exception) {
            // Fallback to biometric settings if security settings not available
            try {
                val biometricIntent = Intent().apply {
                    action = Settings.ACTION_BIOMETRIC_ENROLL
                    flags = Intent.FLAG_ACTIVITY_NEW_TASK
                }
                reactApplicationContext.startActivity(biometricIntent)
            } catch (e2: Exception) {
                // Final fallback to general settings
                val settingsIntent = Intent().apply {
                    action = Settings.ACTION_SETTINGS
                    flags = Intent.FLAG_ACTIVITY_NEW_TASK
                }
                reactApplicationContext.startActivity(settingsIntent)
            }
        }
    }
}