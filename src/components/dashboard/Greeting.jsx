const timeOfDay = () => {
    const h = new Date().getHours();
    return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
};

export function Greeting({ name }) {
    return (
        <div className="flex flex-col gap-1">
            {/* Time of day differs between server and browser, so skip the hydration warning */}
            <h1 className="font-display text-[30px] font-bold tracking-[-0.02em] md:text-4xl" suppressHydrationWarning>
                {timeOfDay()}, {name}
            </h1>
            <p className="text-mute">What can we take off your plate?</p>
        </div>
    );
}
