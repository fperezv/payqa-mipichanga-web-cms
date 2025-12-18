import {PREFERENCES_KEY, PreferencesModel} from '../layout/models/preferences.model';
import {Injectable} from '@angular/core';

@Injectable()
export class PreferencesUtilsService {

    initialPreferences: PreferencesModel = {
        view: {
            pageSize: 10
        }
    };

    getPreferences(): PreferencesModel {
        if (!localStorage.getItem(PREFERENCES_KEY)) {
            localStorage.setItem(PREFERENCES_KEY, JSON.stringify(this.initialPreferences));
        }
        return JSON.parse(localStorage.getItem(PREFERENCES_KEY));
    }

    addToPreferences(key: string, content: any) {
        const preferences = this.getPreferences();
        if (typeof preferences[key] === typeof content) {
            preferences[key] = content;
            localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
        }
    }

    getViewPageSize(): number {
        return this.getPreferences().view.pageSize;
    }

    setViewPageSize(pageSize: number): void {
        const preferences = this.getPreferences();
        if (pageSize) {
            preferences.view.pageSize = pageSize;
            localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
        }
    }

    getPreference(key: string): any {
        return this.getPreferences()[key];
    }

}
