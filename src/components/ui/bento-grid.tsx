import { cn } from "@/lib/utils";

export const BentoGrid = ({
    className,
    children,
}: {
    className?: string;
    children?: React.ReactNode;
}) => {
    return (
        <div
            className={cn(
                "grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto ",
                className
            )}
        >
            {children}
        </div>
    );
};

export const BentoGridItem = ({
    className,
    title,
    description,
    header,
    icon,
}: {
    className?: string;
    title?: string | React.ReactNode;
    description?: string | React.ReactNode;
    header?: React.ReactNode;
    icon?: React.ReactNode;
}) => {
    return (
        <div
            className={cn(
                "row-span-1 rounded-none group/bento hover:shadow-2xl transition duration-300 shadow-sm dark:shadow-none p-6 dark:bg-zinc-900/50 bg-white border border-black/5 dark:border-white/5 justify-between flex flex-col space-y-6",
                className
            )}
        >
            <div className="w-full">
                {header}
            </div>
            <div className="group-hover/bento:translate-x-1 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-3">
                    {icon}
                </div>
                <div className="font-sans font-black text-xl text-foreground mb-2">
                    {title}
                </div>
                {/* Accent Bar */}
                <div className="h-1 w-8 bg-primary mb-4 transition-all duration-300 group-hover:w-12" />
                <div className="font-sans font-medium text-muted-foreground text-sm leading-relaxed">
                    {description}
                </div>
            </div>
        </div>
    );
};
