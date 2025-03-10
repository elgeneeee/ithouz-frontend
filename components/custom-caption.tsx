import { CaptionProps, useNavigation } from "react-day-picker";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

function CustomCaption({ displayMonth }: CaptionProps) {
    const { goToMonth } = useNavigation();
    const currentYear = displayMonth.getFullYear();
    const currentMonth = displayMonth.getMonth();

    const years = Array.from({ length: 50 }, (_, i) => new Date().getFullYear() - i);
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December",
    ];

    return (
        <div className="flex justify-between">
            {/* Month Dropdown */}
            <Select onValueChange={(value) => goToMonth(new Date(currentYear, Number(value)))}>
                <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder={months[currentMonth]} />
                </SelectTrigger>
                <SelectContent side="bottom" align="center" className="h-60">
                    {months.map((month, index) => (
                        <SelectItem key={index} value={String(index)}>
                            {month}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            {/* Year Dropdown */}
            <Select onValueChange={(value) => goToMonth(new Date(Number(value), currentMonth))}>
                <SelectTrigger className="w-[100px]">
                    <SelectValue placeholder={currentYear} />
                </SelectTrigger>
                <SelectContent side="bottom" align="center" className="h-60">
                    {years.map((year) => (
                        <SelectItem key={year} value={String(year)}>
                            {year}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>

        </div>
    );
}

export { CustomCaption }