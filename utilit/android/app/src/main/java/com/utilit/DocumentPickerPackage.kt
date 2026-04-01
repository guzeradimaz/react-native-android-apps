package com.utilit

import com.facebook.react.BaseReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.module.model.ReactModuleInfo
import com.facebook.react.module.model.ReactModuleInfoProvider

class DocumentPickerPackage : BaseReactPackage() {
    override fun getModule(name: String, reactContext: ReactApplicationContext): NativeModule? {
        return when (name) {
            DocumentPickerModule.NAME -> DocumentPickerModule(reactContext)
            PdfUtilsModule.NAME -> PdfUtilsModule(reactContext)
            AudioPlayerModule.NAME -> AudioPlayerModule(reactContext)
            else -> null
        }
    }

    override fun getReactModuleInfoProvider(): ReactModuleInfoProvider {
        return ReactModuleInfoProvider {
            mapOf(
                DocumentPickerModule.NAME to ReactModuleInfo(
                    DocumentPickerModule.NAME, DocumentPickerModule.NAME,
                    false, false, false, false
                ),
                PdfUtilsModule.NAME to ReactModuleInfo(
                    PdfUtilsModule.NAME, PdfUtilsModule.NAME,
                    false, false, false, false
                ),
                AudioPlayerModule.NAME to ReactModuleInfo(
                    AudioPlayerModule.NAME, AudioPlayerModule.NAME,
                    false, false, false, false
                )
            )
        }
    }
}
