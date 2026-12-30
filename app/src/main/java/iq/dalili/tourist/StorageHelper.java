package iq.dalili.tourist;

import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.database.sqlite.SQLiteOpenHelper;

/**
 * Native SQLite persistent key-value storage so user-added places,
 * edits, deletions, favorites, and weather cache survive app restarts
 * and WebView cache clears.
 */
public class StorageHelper extends SQLiteOpenHelper {
    private static final String DB_NAME = "dalili_tourist.db";
    private static final int DB_VERSION = 1;
    private static final String TABLE_KV = "app_store";
    private static final String COL_KEY = "k";
    private static final String COL_VAL = "v";
    private static final String STORE_KEY = "user_store_json";

    public StorageHelper(Context context) {
        super(context, DB_NAME, null, DB_VERSION);
    }

    @Override
    public void onCreate(SQLiteDatabase db) {
        db.execSQL("CREATE TABLE IF NOT EXISTS " + TABLE_KV + " ("
                + COL_KEY + " TEXT PRIMARY KEY, "
                + COL_VAL + " TEXT)");
    }

    @Override
    public void onUpgrade(SQLiteDatabase db, int oldVersion, int newVersion) {
        onCreate(db);
    }

    public synchronized void saveStore(String json) {
        try {
            SQLiteDatabase db = getWritableDatabase();
            ContentValues cv = new ContentValues();
            cv.put(COL_KEY, STORE_KEY);
            cv.put(COL_VAL, json);
            db.insertWithOnConflict(TABLE_KV, null, cv, SQLiteDatabase.CONFLICT_REPLACE);
        } catch (Exception ignored) {
        }
    }

    public synchronized String loadStore() {
        Cursor c = null;
        try {
            SQLiteDatabase db = getReadableDatabase();
            c = db.query(TABLE_KV, new String[]{COL_VAL}, COL_KEY + "=?",
                    new String[]{STORE_KEY}, null, null, null);
            if (c != null && c.moveToFirst()) {
                return c.getString(0);
            }
        } catch (Exception ignored) {
        } finally {
            if (c != null) c.close();
        }
        return "";
    }
}
