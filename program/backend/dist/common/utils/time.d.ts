export declare function generateSlots(start: string, end: string, minutes: number): string[];
export declare function todayStr(now?: Date): string;
export declare function dayOfWeekOf(dateStr: string): number;
export declare function isRealDate(dateStr: string): boolean;
export declare function addDays(dateStr: string, n: number): string;
export declare function isPastSlot(dateStr: string, slot: string, now?: Date): boolean;
