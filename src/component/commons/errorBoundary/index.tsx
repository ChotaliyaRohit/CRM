'use client';

import React, { ReactNode, useEffect, useState } from 'react';

type ErrorBoundaryState = {
    hasError: boolean;
    error?: Error;

};

type ErrorBoundaryProps = {
    children: ReactNode;
};

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);

        // Define a state variable to track whether there is an error or not
        this.state = { hasError: false, error: undefined };
    }

    // Update state so the next render will show the fallback UI
    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { hasError: true, error };
    }

    render() {
        if (this.state.hasError) {

            // You can render any custom fallback UI
            return <ErrorFallback error={this.state.error} />;
        }
        return this.props.children;
    }
}

const ErrorFallback = ({ error, redirectDelay = 5000 }:any) => {
    const [seconds, setSeconds] = useState(redirectDelay / 1000); // Convert milliseconds to seconds

    useEffect(() => {
        // const timer = setInterval(() => {
        //     setSeconds((prev) => {
        //         if (prev <= 1) {
        //             clearInterval(timer);

        //             // window.location.href = '/'; // Redirect when countdown reaches 0
        //             return 0;
        //         }
        //         return prev - 1; // Decrease by 1 second
        //     });
        // }, 1000); // Update every second

        // return () => clearInterval(timer); // Cleanup on unmount
    }, []);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                <h1 className="text-2xl font-bold text-red-600">Oops, there is an error!</h1>
                <p className="mt-4 text-gray-700">
                    Something went wrong. You will be redirected to the dashboard in {seconds} seconds.
                </p>
            </div>
        </div>
    );
};


export default ErrorBoundary;
