export const parseDateParts = (
     date: string | null,
): [number, number, number] | null => {
     if (!date) return null;

     const [year, month, day] = date.split("-").map(Number);

     return [year, month, day];
};