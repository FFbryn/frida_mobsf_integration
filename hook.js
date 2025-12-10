Java.perform(function () {

    // 1. Hook Activity utama (MainActivity)
    try {
        var MainActivity = Java.use("org.fdroid.fdroid.MainActivity");
        MainActivity.onResume.implementation = function () {
            send("[*] MainActivity.onResume() terpanggil");
            return this.onResume();
        };
        send("[+] Hook MainActivity.onResume berhasil");
    } catch (e) {
        send("[!] MainActivity tidak ditemukan: " + e);
    }

    // 2. Hook semua Log.d() agar semua debug log muncul
    try {
        var Log = Java.use("android.util.Log");
        Log.d.overload('java.lang.String', 'java.lang.String').implementation = function (tag, msg) {
            send("[LOG] " + tag + " : " + msg);
            return this.d(tag, msg);
        };
        send("[+] Hook Log.d berhasil");
    } catch (e) {
        send("[!] Gagal hook Log.d: " + e);
    }

    // 3. Hook String.toString() (sering memunculkan info sensitif)
    try {
        var StringCls = Java.use("java.lang.String");
        StringCls.toString.implementation = function () {
            var result = this.toString();
            send("[String] " + result);
            return result;
        };
        send("[+] Hook String.toString berhasil");
    } catch (e) {
        send("[!] String hook error: " + e);
    }

});

