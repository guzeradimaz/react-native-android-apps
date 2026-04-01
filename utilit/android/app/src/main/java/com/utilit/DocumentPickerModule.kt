package com.utilit

import android.app.Activity
import android.content.Intent
import android.database.Cursor
import android.net.Uri
import android.provider.OpenableColumns
import com.facebook.react.bridge.*
import com.facebook.react.module.annotations.ReactModule

@ReactModule(name = DocumentPickerModule.NAME)
class DocumentPickerModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    companion object {
        const val NAME = "DocumentPickerModule"
        private const val REQUEST_CODE = 9001
    }

    private var pickerPromise: Promise? = null

    override fun getName(): String = NAME

    private val activityEventListener = object : BaseActivityEventListener() {
        override fun onActivityResult(
            activity: Activity,
            requestCode: Int,
            resultCode: Int,
            data: Intent?
        ) {
            if (requestCode != REQUEST_CODE) return

            val promise = pickerPromise ?: return
            pickerPromise = null

            if (resultCode == Activity.RESULT_CANCELED) {
                promise.resolve(null)
                return
            }

            if (resultCode != Activity.RESULT_OK || data == null) {
                promise.reject("ERROR", "Document picker failed")
                return
            }

            val uri = data.data
            if (uri == null) {
                promise.reject("ERROR", "No file selected")
                return
            }

            try {
                val result = getFileInfo(uri)
                promise.resolve(result)
            } catch (e: Exception) {
                promise.reject("ERROR", e.message)
            }
        }
    }

    init {
        reactContext.addActivityEventListener(activityEventListener)
    }

    @ReactMethod
    fun pick(mimeTypes: ReadableArray?, promise: Promise) {
        val activity = reactContext.currentActivity
        if (activity == null) {
            promise.reject("ERROR", "Activity is null")
            return
        }

        pickerPromise = promise

        val intent = Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
            addCategory(Intent.CATEGORY_OPENABLE)

            if (mimeTypes != null && mimeTypes.size() > 0) {
                if (mimeTypes.size() == 1) {
                    type = mimeTypes.getString(0)
                } else {
                    type = "*/*"
                    val types = Array(mimeTypes.size()) { mimeTypes.getString(it) }
                    putExtra(Intent.EXTRA_MIME_TYPES, types)
                }
            } else {
                type = "*/*"
            }
        }

        try {
            activity.startActivityForResult(intent, REQUEST_CODE)
        } catch (e: Exception) {
            pickerPromise = null
            promise.reject("ERROR", e.message)
        }
    }

    private fun getFileInfo(uri: Uri): WritableMap {
        val result = Arguments.createMap()
        val contentResolver = reactContext.contentResolver

        result.putString("uri", uri.toString())

        var name = "unknown"
        var size: Long = 0

        val cursor: Cursor? = contentResolver.query(uri, null, null, null, null)
        cursor?.use {
            if (it.moveToFirst()) {
                val nameIndex = it.getColumnIndex(OpenableColumns.DISPLAY_NAME)
                if (nameIndex >= 0) {
                    name = it.getString(nameIndex) ?: "unknown"
                }
                val sizeIndex = it.getColumnIndex(OpenableColumns.SIZE)
                if (sizeIndex >= 0) {
                    size = it.getLong(sizeIndex)
                }
            }
        }

        result.putString("name", name)
        result.putDouble("size", size.toDouble())

        val mimeType = contentResolver.getType(uri) ?: "application/octet-stream"
        result.putString("type", mimeType)

        return result
    }
}
