/** What somebody sets up in Conduit, as `ConfigurationChange.subject` names it. */
export enum ConfigurationSubject {
    ENDPOINT = 'endpoint',
    PROVIDER = 'provider',
    DESTINATION = 'destination',
    ROUTE = 'route',
    CONNECTOR = 'connector',
    CONNECTION = 'connection',
    /** One of the company's own programs, which sends with a key: see `Program`. */
    PROGRAM = 'program',
}
