plugins {
    id("com.android.library")
    id("com.google.devtools.ksp")
    id("io.github.kez-lab.afsm.graph")
    kotlin("android")
}

val afsmVersion = providers.gradleProperty("afsmVersion")
    .orElse("0.1.0")
    .get()

android {
    namespace = "afsm.consumer.smoke"
    compileSdk = 36

    defaultConfig {
        minSdk = 23
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

}

kotlin {
    compilerOptions {
        jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17)
    }
}

dependencies {
    implementation("io.github.kez-lab:afsm-core:$afsmVersion")
    implementation("io.github.kez-lab:afsm-runtime:$afsmVersion")
    implementation("io.github.kez-lab:afsm-viewmodel:$afsmVersion")
    implementation("androidx.lifecycle:lifecycle-viewmodel-savedstate:2.10.0")

    testImplementation("junit:junit:4.13.2")
    testImplementation("io.github.kez-lab:afsm-test:$afsmVersion")
    testImplementation("org.jetbrains.kotlinx:kotlinx-coroutines-test:1.8.1")
}
