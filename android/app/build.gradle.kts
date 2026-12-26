import java.util.Properties
plugins{id("com.android.application")}
val kf=rootProject.file("key.properties")
val ks=Properties().apply{if(kf.exists())load(kf.inputStream())}
android{namespace="com.ht.wolcheok";compileSdk=35
 defaultConfig{applicationId="com.ht.wolcheok";minSdk=28;targetSdk=35;versionCode=10;versionName="3.7"}
 if(kf.exists())signingConfigs{create("ht"){storeFile=rootProject.file("ht.keystore");storePassword=ks["pw"] as String;keyAlias="ht";keyPassword=ks["pw"] as String}}
 buildTypes{release{isMinifyEnabled=false;signingConfig=signingConfigs.findByName("ht")?:signingConfigs.getByName("debug")}}
 compileOptions{sourceCompatibility=JavaVersion.VERSION_17;targetCompatibility=JavaVersion.VERSION_17}
 androidResources{noCompress+=listOf("ogg","png","woff2")}
 sourceSets["main"].assets.srcDir(layout.buildDirectory.dir("webassets"))
 lint{checkReleaseBuilds=false}}
val web=tasks.register<Sync>("web"){from("../../web"){exclude("src/**")};into(layout.buildDirectory.dir("webassets/web"))}
tasks.named("preBuild"){dependsOn(web)}
