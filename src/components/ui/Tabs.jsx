import * as React from "react"
import { cn } from "../../lib/utils"

const Tabs = React.forwardRef(({ className, defaultValue, children, ...props }, ref) => {
    const [activeTab, setActiveTab] = React.useState(defaultValue)

    return (
        <div ref={ref} className={cn("w-full", className)} {...props}>
            {React.Children.map(children, (child) => {
                if (!React.isValidElement(child)) return child

                return React.cloneElement(child, {
                    activeTab,
                    setActiveTab,
                })
            })}
        </div>
    )
})
Tabs.displayName = "Tabs"

const TabsList = React.forwardRef(({ className, activeTab, setActiveTab, children, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "inline-flex h-10 items-center justify-center rounded-md bg-slate-100 p-1 text-slate-500",
            className
        )}
        {...props}
    >
        {React.Children.map(children, (child) => {
            if (!React.isValidElement(child)) return child

            return React.cloneElement(child, { activeTab, setActiveTab })
        })}
    </div>
))
TabsList.displayName = "TabsList"

const TabsTrigger = React.forwardRef(({ className, value, activeTab, setActiveTab, children, ...props }, ref) => {
    const handleClick = () => setActiveTab?.(value)

    return (
        <button
            ref={ref}
            type="button"
            onClick={handleClick}
            className={cn(
                "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all",
                activeTab === value
                    ? "bg-white text-slate-950 shadow-sm"
                    : "hover:bg-slate-200 hover:text-slate-900",
                className
            )}
        >
            {children}
        </button>
    )
})
TabsTrigger.displayName = "TabsTrigger"

const TabsContent = React.forwardRef(({ className, value, activeTab, children }, ref) => {
    const isActive = activeTab === value

    return (
        <div
            ref={ref}
            className={cn("mt-2", !isActive && "hidden", className)}
        >
            {children}
        </div>
    )
})
TabsContent.displayName = "TabsContent"

export { Tabs, TabsList, TabsTrigger, TabsContent }
