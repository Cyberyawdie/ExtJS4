/**
 * @class Ext.calendar.form.field.TimezoneCombo
 * @extends Ext.form.field.ComboBox
 * A combobox for selecting timezones. This widget allows users to change the timezone 
 * display for calendar events without modifying the underlying data.
 */
Ext.define('Ext.calendar.form.field.TimezoneCombo', {
    extend: 'Ext.form.field.ComboBox',
    alias: 'widget.timezonecombo',
    
    fieldLabel: 'Timezone',
    queryMode: 'local',
    displayField: 'name',
    valueField: 'offset',
    editable: false,
    triggerAction: 'all',
    width: 300,
    
    initComponent: function() {
        this.store = Ext.create('Ext.data.Store', {
            fields: ['name', 'offset'],
            data: [
                {name: 'UTC-12:00 (Baker Island)', offset: -12},
                {name: 'UTC-11:00 (Samoa)', offset: -11},
                {name: 'UTC-10:00 (Hawaii)', offset: -10},
                {name: 'UTC-09:00 (Alaska)', offset: -9},
                {name: 'UTC-08:00 (Pacific)', offset: -8},
                {name: 'UTC-07:00 (Mountain)', offset: -7},
                {name: 'UTC-06:00 (Central)', offset: -6},
                {name: 'UTC-05:00 (Eastern)', offset: -5},
                {name: 'UTC-04:00 (Atlantic)', offset: -4},
                {name: 'UTC-03:00 (Buenos Aires)', offset: -3},
                {name: 'UTC-02:00 (Mid-Atlantic)', offset: -2},
                {name: 'UTC-01:00 (Azores)', offset: -1},
                {name: 'UTC+00:00 (London)', offset: 0},
                {name: 'UTC+01:00 (Paris)', offset: 1},
                {name: 'UTC+02:00 (Cairo)', offset: 2},
                {name: 'UTC+03:00 (Moscow)', offset: 3},
                {name: 'UTC+04:00 (Dubai)', offset: 4},
                {name: 'UTC+05:00 (Karachi)', offset: 5},
                {name: 'UTC+05:30 (Mumbai)', offset: 5.5},
                {name: 'UTC+06:00 (Dhaka)', offset: 6},
                {name: 'UTC+07:00 (Bangkok)', offset: 7},
                {name: 'UTC+08:00 (Beijing)', offset: 8},
                {name: 'UTC+09:00 (Tokyo)', offset: 9},
                {name: 'UTC+10:00 (Sydney)', offset: 10},
                {name: 'UTC+11:00 (Solomon Islands)', offset: 11},
                {name: 'UTC+12:00 (Fiji)', offset: 12}
            ]
        });
        
        // Set default to local timezone offset
        var localOffset = -(new Date().getTimezoneOffset() / 60);
        this.value = localOffset;
        
        this.callParent(arguments);
    }
});
