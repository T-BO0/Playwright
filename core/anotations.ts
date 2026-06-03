/* eslint-disable @typescript-eslint/no-explicit-any */
import test from "@playwright/test";


export function Step(stepName?: string) {
    return function decorator<T>(

        target: (this: T, ...args: any[]) => any,
        context: ClassMethodDecoratorContext<T>
    ) {
        return function replacementMethod(this: T, ...args: any[]) {

            const name = stepName || `${(this as any).constructor.name}.${(context.name as string)}`;
            
            return test.step(name, async () => {
                return await target.call(this, ...args);
            });
        };
    };
}