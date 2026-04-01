package com.utilit

import android.media.MediaPlayer
import android.net.Uri
import com.facebook.react.bridge.*
import com.facebook.react.module.annotations.ReactModule
import com.facebook.react.modules.core.DeviceEventManagerModule

@ReactModule(name = AudioPlayerModule.NAME)
class AudioPlayerModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    companion object {
        const val NAME = "AudioPlayerModule"
    }

    private var mediaPlayer: MediaPlayer? = null
    private var isPrepared = false

    override fun getName(): String = NAME

    @ReactMethod
    fun load(filePath: String, promise: Promise) {
        try {
            release()
            mediaPlayer = MediaPlayer().apply {
                val cleanPath = filePath.removePrefix("file://")
                if (filePath.startsWith("content://")) {
                    setDataSource(reactContext, Uri.parse(filePath))
                } else {
                    setDataSource(cleanPath)
                }
                setOnPreparedListener { mp ->
                    isPrepared = true
                    val result = Arguments.createMap()
                    result.putDouble("duration", mp.duration.toDouble() / 1000.0)
                    promise.resolve(result)
                }
                setOnCompletionListener {
                    sendEvent("onPlaybackComplete", Arguments.createMap())
                }
                setOnErrorListener { _, what, extra ->
                    isPrepared = false
                    sendEvent("onPlaybackError", Arguments.createMap().apply {
                        putInt("what", what)
                        putInt("extra", extra)
                    })
                    true
                }
                prepareAsync()
            }
        } catch (e: Exception) {
            promise.reject("ERROR", "Failed to load audio: ${e.message}")
        }
    }

    @ReactMethod
    fun play(promise: Promise) {
        try {
            val mp = mediaPlayer
            if (mp != null && isPrepared) {
                mp.start()
                promise.resolve(true)
            } else {
                promise.reject("ERROR", "Player not ready")
            }
        } catch (e: Exception) {
            promise.reject("ERROR", e.message)
        }
    }

    @ReactMethod
    fun pause(promise: Promise) {
        try {
            mediaPlayer?.let {
                if (it.isPlaying) it.pause()
            }
            promise.resolve(true)
        } catch (e: Exception) {
            promise.reject("ERROR", e.message)
        }
    }

    @ReactMethod
    fun stop(promise: Promise) {
        try {
            mediaPlayer?.let {
                if (it.isPlaying) it.stop()
                isPrepared = false
            }
            promise.resolve(true)
        } catch (e: Exception) {
            promise.reject("ERROR", e.message)
        }
    }

    @ReactMethod
    fun seekTo(positionSeconds: Double, promise: Promise) {
        try {
            mediaPlayer?.seekTo((positionSeconds * 1000).toInt())
            promise.resolve(true)
        } catch (e: Exception) {
            promise.reject("ERROR", e.message)
        }
    }

    @ReactMethod
    fun setSpeed(speed: Float, promise: Promise) {
        try {
            mediaPlayer?.let {
                if (android.os.Build.VERSION.SDK_INT >= 23) {
                    val params = it.playbackParams
                    params.speed = speed
                    it.playbackParams = params
                }
            }
            promise.resolve(true)
        } catch (e: Exception) {
            promise.reject("ERROR", e.message)
        }
    }

    @ReactMethod
    fun getPosition(promise: Promise) {
        try {
            val mp = mediaPlayer
            if (mp != null && isPrepared) {
                val result = Arguments.createMap()
                result.putDouble("position", mp.currentPosition.toDouble() / 1000.0)
                result.putDouble("duration", mp.duration.toDouble() / 1000.0)
                result.putBoolean("isPlaying", mp.isPlaying)
                promise.resolve(result)
            } else {
                val result = Arguments.createMap()
                result.putDouble("position", 0.0)
                result.putDouble("duration", 0.0)
                result.putBoolean("isPlaying", false)
                promise.resolve(result)
            }
        } catch (e: Exception) {
            promise.reject("ERROR", e.message)
        }
    }

    @ReactMethod
    fun release(promise: Promise? = null) {
        try {
            mediaPlayer?.let {
                if (it.isPlaying) it.stop()
                it.release()
            }
            mediaPlayer = null
            isPrepared = false
            promise?.resolve(true)
        } catch (e: Exception) {
            promise?.reject("ERROR", e.message)
        }
    }

    @ReactMethod
    fun addListener(eventName: String) {}

    @ReactMethod
    fun removeListeners(count: Int) {}

    private fun sendEvent(eventName: String, params: WritableMap) {
        reactContext
            .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
            .emit(eventName, params)
    }

    override fun onCatalystInstanceDestroy() {
        release()
    }
}
