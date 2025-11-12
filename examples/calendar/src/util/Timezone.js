/**
 * @class Ext.calendar.util.Timezone
 * Utility class for handling timezone conversions in the calendar.
 * This class provides functions to convert dates between timezones for display purposes
 * without modifying the underlying data store.
 */
Ext.define('Ext.calendar.util.Timezone', {
    singleton: true,
    
    /**
     * Current timezone offset in hours from UTC.
     * Null means use local browser timezone.
     */
    currentOffset: null,
    
    /**
     * Sets the current timezone offset
     * @param {Number} offset Timezone offset in hours from UTC (e.g., -5 for EST, 0 for UTC, +9 for JST)
     */
    setTimezoneOffset: function(offset) {
        this.currentOffset = offset;
    },
    
    /**
     * Gets the current timezone offset
     * @return {Number} The current timezone offset in hours, or null if using local timezone
     */
    getTimezoneOffset: function() {
        return this.currentOffset;
    },
    
    /**
     * Checks if a custom timezone is currently active
     * @return {Boolean} True if a custom timezone is set, false if using local timezone
     */
    hasCustomTimezone: function() {
        return this.currentOffset !== null;
    },
    
    /**
     * Converts a date to the currently selected timezone for display
     * @param {Date} date The date to convert
     * @return {Date} A new Date object adjusted to the selected timezone
     */
    toDisplayTimezone: function(date) {
        if (!date || this.currentOffset === null) {
            return date;
        }
        
        // Get UTC timestamp
        var utcTime = date.getTime() + (date.getTimezoneOffset() * 60000);
        
        // Apply the desired timezone offset
        var displayTime = utcTime + (this.currentOffset * 3600000);
        
        return new Date(displayTime);
    },
    
    /**
     * Formats a date in the display timezone
     * @param {Date} date The date to format
     * @param {String} format The Ext.Date format string
     * @return {String} The formatted date string in the display timezone
     */
    formatInDisplayTimezone: function(date, format) {
        if (!date) {
            return '';
        }
        var displayDate = this.toDisplayTimezone(date);
        return Ext.Date.format(displayDate, format);
    },
    
    /**
     * Resets the timezone to the browser's local timezone
     */
    resetToLocalTimezone: function() {
        this.currentOffset = null;
    }
});
