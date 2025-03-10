import { HTMLAttributes } from "react";
import { TriangleAlert } from "lucide-react";
interface ErrorProps extends HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

export const FormError = ({ className, children, ...props }: ErrorProps) => {
    return (
        <div
            className={`text-red-600 text-sm rounded-md bg-red-100 p-2 ${className}`}
            {...props}
        >
            <div className="flex items-center space-x-1">
                <TriangleAlert className="" size={16} color="#e7000b" strokeWidth={2}/>
                <p className="font-semibold">Error</p>
            </div>
            {children}
        </div>
    );
};
