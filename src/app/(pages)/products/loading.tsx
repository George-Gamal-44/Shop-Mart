import React from "react";

export default function Loading() {
    return <>
        <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground">

            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary text-primary-foreground flex items-center justify-center font-bold rounded">
                    S
                </div>

                <h1 className="text-2xl font-bold">
                    ShopMart
                </h1>
            </div>

            <div className="w-10 h-10 border-4 border-muted border-t-foreground rounded-full animate-spin"></div>

        </div>

    </>
}
