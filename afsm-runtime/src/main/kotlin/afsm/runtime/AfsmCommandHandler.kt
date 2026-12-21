package afsm.runtime

/** Delivers typed result events to the host executing this command. */
public fun interface AfsmCommandScope<in E : Any> {
    public suspend fun send(event: E)
}

public fun interface AfsmCommandHandler<C : Any, E : Any> {
    /**
     * Executes one command emitted by a state machine transition.
     *
     * Command results should be converted back into events through [AfsmCommandScope.send]. The
     * runtime queues sent events instead of re-entering the state machine
     * recursively. The same handler executes phase-owned invocations; those
     * implementations must cooperate with coroutine cancellation.
     */
    public suspend fun AfsmCommandScope<E>.handle(command: C)

    public companion object {
        /**
         * Returns a command handler that intentionally ignores emitted commands.
         *
         * Use this only for machines that never emit commands. If a machine can
         * emit repository, database, timer, or SDK work, pass an explicit
         * `AfsmCommandHandler` or Kotlin SAM lambda to execute that work and
         * send typed result events.
         */
        public fun <C : Any, E : Any> none(): AfsmCommandHandler<C, E> {
            return AfsmCommandHandler { _ -> }
        }
    }
}
