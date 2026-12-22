/** What tells an endpoint that a webhook is one it has already had. */
export enum RepeatKeySource {
    /** The value of one request header, such as `x-github-delivery` or `webhook-id`. */
    HEADER = 'header',

    /** One value in the JSON body, read by a dotted path such as `id` or `data.object.id`. */
    BODY_FIELD = 'body-field',

    /** The whole body, byte for byte. For a provider that sends no identifier. */
    WHOLE_BODY = 'whole-body',
}
