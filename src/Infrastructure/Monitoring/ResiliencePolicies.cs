using Polly;
using Polly.Extensions.Http;
using Polly.Retry;
using Polly.CircuitBreaker;

namespace AiStudentTutor.Infrastructure.Monitoring;

public static class ResiliencePolicies
{
    public static AsyncRetryPolicy<HttpResponseMessage> GetRetryPolicy()
    {
        return HttpPolicyExtensions
            .HandleTransientHttpError()
            .OrResult(msg => msg.StatusCode == System.Net.HttpStatusCode.TooManyRequests)
            .WaitAndRetryAsync(
                retryCount: 3,
                sleepDurationProvider: retryAttempt =>
                    TimeSpan.FromSeconds(Math.Pow(2, retryAttempt)),
                onRetry: (outcome, timespan, retryAttempt, context) =>
                {
                    Console.WriteLine($"[RETRY] Attempt {retryAttempt} after {timespan.TotalSeconds}s. Error: {outcome.Exception?.Message ?? outcome.Result?.StatusCode.ToString()}");
                });
    }

    public static AsyncCircuitBreakerPolicy<HttpResponseMessage> GetCircuitBreakerPolicy()
    {
        return HttpPolicyExtensions
            .HandleTransientHttpError()
            .CircuitBreakerAsync(
                handledEventsAllowedBeforeBreaking: 5,
                durationOfBreak: TimeSpan.FromSeconds(30),
                onBreak: (outcome, timespan) =>
                {
                    Console.WriteLine($"[CIRCUIT BREAKER] Open for {timespan.TotalSeconds}s due to: {outcome.Exception?.Message}");
                },
                onReset: () =>
                {
                    Console.WriteLine("[CIRCUIT BREAKER] Reset — circuit closed.");
                });
    }
}
