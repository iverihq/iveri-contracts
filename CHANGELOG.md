# Changelog

Breaking changes and how to move across them. Additions are described in the README.

## The next minor after 0.315.0 — the emails about an order called off, in commerce

**What changed.** In `@iveri/contracts/commerce`, `OrderMessageKind` gains `called-off` and `refunded`. `OrderMessageWays` keeps its one key, `sent`:
the two new kinds go by email only.

**Who is affected.** `commerce-tenant-admin-web` words every kind in a table over the whole enum and adds two rows; it is live before
`commerce-api` lists them, because an older panel cannot show a kind it does not know.

## The next minor after 0.310.0 — a stand-in for an accountant who is away

**What changed.** In `@iveri/contracts/finance-crm` four required fields join answers: `FinanceCrmClient.standIn`, `FinanceCrmJob.standIn`,
`FinanceCrmMonthRow.standIn` and `FinanceCrmMe.standingInFor`. `FinanceCrmAccessAction` gains `stand-in-set` and `stand-in-ended`,
`FinanceCrmRefusal` gains `stand-in-overlap`, `stand-in-same-person`, `stand-in-days`, `stand-in-too-long` and `stand-in-keeps-name`. New:
`FinanceCrmStandIn`, `FinanceCrmStandIns`, `CreateFinanceCrmStandInBody`, `FinanceCrmStandInNow`, `FinanceCrmStandingInFor` and
`FINANCE_CRM_LIMITS.standInDays`.

**Who is affected.** `finance-crm-api` answers the fields before `finance-crm-web` shows them; a client reads a missing one as null or as nobody.
`finance-crm-web` words every action of the access log in a table over the whole enum and adds the rows. A fixture that builds a client, a job, a
row of the month or `FinanceCrmMe` adds the field.

## The next minor after 0.311.0 — a company calls a delivery off, and the price of a return, in delivery

**What changed.** In `@iveri/contracts/delivery`, required fields join answers: `DeliveryBoardJob.callOff`, `DeliveryBoardJob.returnPrice` and
`DeliveryDailyTotals.returnFees`. New: `DeliveryCallOffReason`, `DeliveryReturnPriceKind` and the types around them.

**Who is affected.** `delivery-api` answers them before the clients show them; a client reads a missing one as null or empty. A fixture that builds a
`DeliveryBoardJob` or a `DeliveryDailyTotals` adds them.
## The next minor after 0.311.0 — corrections of days off, attendance rules and a company's first week in HR

**What changed.** In `@iveri/contracts/hr` required fields join answers: `HrLeaveBalance.corrections`; `marks` on
`HrTimesheetDay`, `HrAttendanceTodayRow` and `HrAttendanceSummaryRow`; `rules` on `HrAttendanceSummary` and
`HrMyAttendance`. New: `HrLeaveCorrection`, `HrAttendanceRuleKind`, `HrAttendanceMarkKind`, `HrAttendanceRule`,
`HrAttendanceRules`, `SaveHrAttendanceRulesRequest`, `HrAttendanceMark`, `HrAttendanceMarkCounts`,
`HR_ATTENDANCE_RULE_MINUTES`, `StartHrCompanyRequest`.

**Who is affected.** `hr-api` answers the fields before its clients show them; a client reads a missing one as an empty
list or zero counts. A fixture that builds one of these adds them.
## The next minor after 0.311.0 — a creator signs up with an invitation

**What changed.** `CreatorRefusal` in `@iveri/contracts/creator` gains `invitation-needed`, `invitation-invalid`, `sign-up-running`,
`already-invited` and `invitation-state`. New: `CreatorSignUpMode`, `CreatorInvitation` with its states, and what the panel's and the back
office's BFFs answer.

**Who is affected.** `POST /channel` can answer `invitation-needed` to a company that has no channel, so `creator-tenant-admin-web` words it
before `creator-api` sends it. A table that is complete over `CreatorRefusal` needs five rows.

## The next minor after 0.310.0 — somebody removed from a group stays out of its links

**What changed.** `ChatRefusal` in `@iveri/contracts/chat` gains `removed-from-group`, the answer to opening or accepting a group's
invitation link after an owner or admin removed this person. Adding them again ends it.

**Who is affected.** A client gives the reason its sentence before `chat-api` sends it. A table that is complete over `ChatRefusal` needs a row.

## The next minor after 0.310.0 — who finished a visit at a clinic

**What changed.** In `@iveri/contracts/clinic` two required fields join `ClinicAppointment`: `completedAt` and `completedBy`. `ClinicRefusal`
gains `not-own-visit`. New: `ClinicCompletionSource`.

**Who is affected.** `clinic-api` answers the fields before `clinic-tenant-admin-web` shows them; a client reads a missing one as null. A fixture
that builds a `ClinicAppointment` adds them.

## The next minor after 0.310.0 — why a gym class was called off, for its members

**What changed.** In `@iveri/contracts/gym` one required field joins two answers: `GymSession.reasonForMembers` and
`GymMyBooking.reasonForMembers`. `CancelGymSessionRequest` gains the optional `reasonForMembers`. New: `WriteGymReasonForMembersRequest`,
`GYM_REASON_FOR_MEMBERS_MAX_LENGTH`. `cancelReason` stays what it was: for staff only.

**Who is affected.** `gym-api` must know the field before the panel sends it. A fixture that builds a `GymSession` or a `GymMyBooking` adds it.

## The next minor after 0.308.0 — why a reply in Unibox did not arrive

**What changed.** In `@iveri/contracts/unibox` three required fields join answers: `Message.failureCause`, `Message.failedAt` and
`Channel.failingSince`. New: `MessageFailureCause`.

**Who is affected.** `unibox-api` answers them before `unibox-web` shows them; a client reads a missing one as null. A fixture that builds a
`Message` or a `Channel` adds them.

## The next minor after 0.306.0 — replies that never reached the customer in Unibox

**What changed.** In `@iveri/contracts/unibox` two required fields join answers: `Conversation.unsentSince` and `Channel.unsentConversationCount`.
`GetConversationsQuery` gains the optional `hasUnsentReply`.

**Who is affected.** `unibox-api` answers the fields and knows the filter before `unibox-web` asks for it. A fixture that builds a `Conversation` or a
`Channel` adds them.

## The next minor after 0.302.0 — a reply that knows what its writer had seen

**What changed.** `UniboxRefusal` in `@iveri/contracts/unibox` gains `answered-meanwhile`. `SendMessageBody` gains the optional `lastSeenMessageId`.
New: `AnsweredMeanwhileDetails`.

**Who is affected.** `unibox-api` must know the field before a client sends it. The refusal reaches only a client that sends it.

## The next minor after 0.298.0 — a table of reminders and a forecast of the credits in Tsnoba

**What changed.** `SmsAttentionKind` in `@iveri/contracts/sms` gains `credits-short`. New: `SendSmsTableRequest`, `SmsTableRow`, `SmsCreditForecast`,
`SmsForecastItem`, `SmsForecastDay`, `SmsForecastItemKind`, `SMS_LIMITS.tableRows` and `SMS_LIMITS.forecastDays`.

**Who is affected.** `sms-tenant-admin-web` words every matter that needs attention in a table over the whole enum. It adds the row and goes out before
`sms-api` answers the new value.

## The next minor after 0.295.0 — a sale with a first and a last day

**What changed.** `CommerceRefusal` in `@iveri/contracts/commerce` gains `price-changed`, `sale-days-out-of-range` and `already-on-sale`.
`CommerceAppProduct` gains the optional `saleEndsOn` and `saleEndsAt`.

**Who is affected.** A client that words every refusal in a table over the whole enum adds the three; only `price-changed` reaches a shopper.

## The next minor after 0.294.0 — a courier gives a delivery back before collecting it

**What changed.** `MobilityDispatchStatus` in `@iveri/contracts/mobility` gains `handed-back`, a state a dispatch ends in. In
`@iveri/contracts/delivery`, a required field joins an answer: `DeliveryBoardJob.handBacks`. New: `DeliveryHandBackReason`,
`DeliveryJobHandBack`, `DeliveryHandBackReceipt` and `HandBackDeliveryJobRequest`.

**Who is affected.** `iveri-mobility-api` and `delivery-api` must answer the new values. A table over every `MobilityDispatchStatus` adds a
row, and a client that builds a `DeliveryBoardJob` in a test adds the field. Taxi changes nothing: a plain release is as it was.

## The next minor after 0.293.0 — a restaurant's bill paid dish by dish

**What changed.** In `@iveri/contracts/restaurant`, required fields join answers: `RestaurantPayment.dishes`, `RestaurantBill.paidDishes` and
`PublicRestaurantTableBill.paidDishes`. `RestaurantRefusal` gains `dish-already-paid` and `bill-changed`. New: `RestaurantBillDish`, and the
optional `dishes` of `RecordRestaurantPaymentRequest`.

**Who is affected.** `restaurant-api` must answer the new fields, and goes out before the clients that read them. A client that builds a bill or
a payment in a test adds them, and one that words every refusal in a table adds the words.

## The next minor after 0.292.0 — a file through a connection in Conduit

**What changed.** In `@iveri/contracts/conduit`, `ConnectorOperation` gains a required `file`, null for an operation that gives none. New:
`ConnectorFileOperation`, `FetchFileRequest`, `FileFetchFailure`, `FILE_FETCH_CONTENT_TYPES`, `FILE_FETCH_MAX_BYTES` and the platform
permission `conduit:file:fetch-any`.

**Who is affected.** `conduit-api` must answer the new field, and takes a connector without it. A client that edits a connector has to send
back the `file` it read, or saving takes it away.

## The next minor after 0.287.0 — public holidays in Unibox's answer times

**What changed.** In `@iveri/contracts/unibox`, required fields join answers: `UniboxWorkingHours.areHolidaysOff`, `AnswerTimes.areHolidaysOff`
and `AnswerTimes.holidaysOff`. New: `SetUniboxWorkingHoursBody`, the request, where the field is optional.

**Who is affected.** `unibox-api` must answer the new fields. A client that builds an `AnswerTimes` in a test adds them.

## The next minor after 0.282.0 — a route that holds itself, and a last moment for a message

**What changed.** In `@iveri/contracts/messaging`, required fields join an answer: `MessagingRoute.hold` and `.limitUnit`. `MessagingRefusal`
gains `send-by-passed`, and `NotificationSmsProblem` gains `too-late`. Everything else is an optional field of a request.

**Who is affected.** `iveri-messaging-api` must answer the new fields. A client that builds a route in a test adds them, and one that words
every refusal or problem in a table adds the words.

## The next minor after 0.280.0 — pausing an outbound connection in Conduit

**What changed.** In `@iveri/contracts/conduit`, required fields join answers: `Connection.pause`, `Dispatch.isHeld` and `DispatchBacklog.held`.
New: `ConnectionPause`, `PauseConnectionBody`, `ResumeConnectionBody`, `ResumeConnectionResult`, `HeldDispatchesGroup`, `HeldDispatchesGroupsList`
and `ConnectionRefusalReason`.

**Who is affected.** `conduit-api` must answer the new fields. A client that builds a `Connection` or a `Dispatch` in a test adds them. A product
that sends through Conduit changes nothing: a held dispatch is accepted as before and reads `pending`.

## The next minor after 0.280.0 — following back from Ezo's activity

**What changed.** In `@iveri/contracts/social`, a required field joins an answer: `SocialActivityItem.relationship`.

**Who is affected.** `social-api` must answer the new field. A client that builds an activity line in a test adds it.

## The next minor after 0.273.0 — a note kept with a saved place, and trips for work

**What changed.** In `@iveri/contracts/taxi`, a required field joins an answer: `TaxiAppSavedPlace.pickupNote`. New: `TAXI_PLACE_NOTE_MAX`,
`TaxiWorkTripMark`, `TaxiWorkTrip` and `TaxiWorkTripMonth`.

**Who is affected.** `taxi-api` must answer the new field. A client that builds a saved place in a test adds it.

## The next minor after 0.272.0 — letting people pass, and the last number of a day, in the queue

**What changed.** In `@iveri/contracts/queue`, required fields join answers: `QueueVisitorTicket.letPassCount` and `.letPassUpTo`,
`QueueTicket.letPassCount` and `.callsSinceWaiting`, `QueuePlace.stopsBeforeClosing`, `QueuePublicService.isFullNow` and `QueueBoardService.isFullNow`.
`QueueRefusal` gains `full-now` and `nobody-behind`. Everything else is an addition.

**Who is affected.** `queue-api` must answer the new fields. A client that builds one of these answers in a test adds them, and one that
words every refusal in a table adds the words.

## The next minor after 0.272.0 — a code of their own for everybody a campaign reaches

**What changed.** `@iveri/contracts/sms` gains `SmsCampaignCode`, `SmsPersonalCode`, `SmsCodeState`, `LookUpSmsCodeRequest`,
`SMS_CODE_FIELD` and three limits. Required fields join answers: `SmsCampaign.code` and `SmsCampaignDetail.usedCodeCount`. `SmsRefusal`
gains `campaign-code`, `code-unknown`, `code-used` and `code-ended`; `SmsRole` gains `sms-cashier`; the permission `sms:code:use` is new.

**Who is affected.** `sms-api` must answer the new fields, and gives the permission to roles of companies that already send. A client
that words every `SmsRefusal` or `SmsRole` in a table adds the words.

## The next minor after 0.271.0 — a gym's training days and the desk's book

**What changed.** `@iveri/contracts/gym` gains `GymDeskNote`, `GymDeskBook`, `CreateGymDeskNoteRequest` and three limits, and
`SetGymRoutineDaysRequest`. A required field joins an answer: `GymRoutine.weekdays`. `GymRefusal` gains `desk-book-full`.

**Who is affected.** `gym-api` must answer the new field. A client that builds a routine in a test adds it, and one that words every
`GymRefusal` in a table adds the words.

## The next minor after 0.271.0 — audiences that follow rules, in Tsnoba

**What changed.** `@iveri/contracts/sms` gains `SmsAudience` and what belongs to it, `SMS_AUDIENCE_DAYS`, `SaveSmsCampaignRequest.audienceIds`
and three limits. A required field joins an answer: `SmsCampaign.audiences`. `SmsRefusal` gains `audience-name-taken`, `audience-in-use` and
`too-many-audiences`, and `group-in-use` also names audiences.

**Who is affected.** `sms-api` must answer the new field. A client that builds a campaign in a test adds it, and one that words every
`SmsRefusal` in a table adds the words.

## The next minor after 0.267.0 — a text to somebody who phoned for a taxi

**What changed.** `@iveri/contracts/taxi` gains `TaxiSmsSettings`, `TaxiCallerMessages`, `TAXI_CALLER_MESSAGES_MAX`, an optional
`callerLocaleCode` on `BookTaxiRideByPhoneRequest`, and the refusals `caller-messages-full` and `caller-not-reachable`.

**Who is affected.** Nobody has to change. A client that words every `TaxiRefusal` in a table adds the two words.

## The next minor after 0.265.0 — sent on to another service, and going first, in the queue

**What changed.** In `@iveri/contracts/queue`, required fields join answers: `QueueTicket.goesFirst` and `.sentOnAt`, and
`QueueVisitorTicket.sentOnAt`. `QueueTicketAction` gains `go-first` and `go-in-turn`. Everything else is an addition.

**Who is affected.** `queue-api` must answer the new fields. A client that builds one of these answers in a test adds them, one that words
every action in a table adds the words, and `queue-tenant-admin-bff` lets the new addresses through.

## The next minor after 0.262.0 — a car somebody is looking for, and one kept for a few days, for a dealer

**What changed.** In `@iveri/contracts/dealer-crm`, required fields join answers: `DealerLeadRow.wantedCar`; `DealerLead.matches` and
`.holds`; `DealerCarRow.heldUntil`; `DealerCar.hold`. `DealerLeadKind` gains `wanted-car`, `DealerTodayKind` `lead-match` and
`hold-ending`, and `DealerRefusal` `car-held` and `lead-closed`. Everything else is an addition.

**Who is affected.** `dealer-crm-api` must answer the new fields. A client that builds one of these answers in a test adds them, and one
that words every value of these lists in a table adds the words.

## The next minor after 0.260.0 — how a campaign went, in the list, in Tsnoba

**What changed.** The items of `SmsCampaignsPage` are `SmsCampaignListItem`: a campaign with the required `figures`.

**Who is affected.** `sms-tenant-admin-bff` and the panel, where a test builds a page of campaigns: add `figures: null`.

## The next minor after 0.258.0 — interviews and time on projects, in HR

**What changed.** In `@iveri/contracts/hr`, `HrWaitingView` gains the required `interviews`, and `HrRefusal` gains ten words
(`interview-*`, `application-closed` and `project-*`). Everything else is an addition.

**Who is affected.** `hr-web-bff` and `hr-app-bff` must answer `interviews`. A client that builds a `HrWaitingView` in a test adds it, and
one that words every refusal in a table adds the words.

## The next minor after 0.258.0 — a contact passed on, and voice notes heard, in Baasi

**What changed.** `ChatMessageKind` gains `contact`. Everything else in `@iveri/contracts/chat` is an optional addition.

**Who is affected.** A client that words or draws every `ChatMessageKind` in a table adds one. Only Baasi's own conversations hold such a message.

## The next minor after 0.258.0 — a group in use, in Tsnoba

**What changed.** `SmsRefusal` gains `group-in-use`: a group that a form or an automatic message puts to use cannot be deleted.

**Who is affected.** A client that words every refusal in a table adds the word.

## The next minor after 0.256.0 — forms, counted links, automatic messages and statistics, in Tsnoba

**What changed.** In `@iveri/contracts/sms`, required fields join answers: `SmsContact.birthday` and `.dates`; `SmsConsentEvent.form`;
`SmsCampaign.countedUrl` and `.followUp`; `SmsCampaignDetail.openedCount` and `.linksEndAt`. `SmsConsentSource` gains `form`,
`SmsImportColumnRole` `birthday` and `date`, `SmsImportProblem` `date-invalid`, `SmsAttentionKind` `automation-paused`, and `SmsRefusal` thirteen
words. Everything else is an addition.

**Who is affected.** `sms-api` must answer the new fields. A client that builds one of these answers in a test adds them, and one that words
every value of these lists in a table adds the words.

## The next minor after 0.249.0 — a dealer's trade-ins and reports

**What changed.** In `@iveri/contracts/dealer-crm`, required fields join answers: `DealerPayment.tradeInCar`,
`DealerMyPayment.tradeInCar`, `DealerCost.isTradeIn`, `DealerCar.tradeInDealId`, `DealerLeadRow.hasOfferedCar` and
`DealerLead.offeredCar`. `DealerPaymentMethod` gains `trade-in`, which `CreateDealerPaymentRequest` and `RefundDealerPaymentRequest` do
not take. `DealerRefusal` gains `cost-is-trade-in` and `trade-in-in-use`. Everything else is an addition.

**Who is affected.** `dealer-crm-api` must answer the new fields. A client that builds one of these answers in a test adds them; one
that words every payment method or refusal in a table adds the words, and one that lists the methods to choose from leaves `trade-in` out.

## The next minor after 0.249.0 — preferred couriers and corrected details, in delivery

**What changed.** In `@iveri/contracts/delivery`, required fields join answers: `DeliveryBoardJob.detailsCorrectedAt`;
`DeliveryCourierPeriodTotals.preferredBySenders` and `.avoidedBySenders`; `DeliveryAppJob.detailsCorrection`. `DeliveryRefusal` gains
`courier-marks-full`. Everything else is an addition.

**Who is affected.** `delivery-api` must answer the new fields. A client that builds one of these answers in a test adds them, and one
that words every refusal in a table adds a word.

## The next minor after 0.246.0 — choosing where to sit, and a review after a visit, in the restaurant

**What changed.** In `@iveri/contracts/restaurant`, `RestaurantReview.orderId` may be null, and required fields join answers:
`RestaurantFloorArea.isChosenOnline`; `RestaurantReservation.area`; `MyRestaurantReservation.area` and `.canReview`;
`PublicRestaurantReservationSlots.areas`; `RestaurantReview.kind`, `.reservationId` and `.visitedAt`; `PublicRestaurantReview.kind`.
`RestaurantRefusal` gains `review-closed`, `area-not-offered` and `area-full`. Everything else is an addition.

**Who is affected.** `restaurant-api` must answer the new fields. A client that reads a review's `orderId` handles null, one that
words every `RestaurantRefusal` needs a sentence for the new ones, and fixtures of the types above need the new fields.

## The next minor after 0.246.0 — scheduled replies and presence in Unibox, self-pausing destinations and silent endpoints in Conduit

**What changed.** In `@iveri/contracts/unibox`, `Conversation` gains the required `scheduledReplies`, and `UniboxRefusal` gains
`send-time-in-past`, `send-time-too-far`, `scheduled-reply-limit-reached`, `scheduled-reply-sending` and
`scheduled-reply-held`. In `@iveri/contracts/conduit`, `Destination` gains the required `autoPause`, `DestinationPause` the
required `automatic`, and `Endpoint` the required `lastReceivedAt`, `quietAfterHours` and `quietSince`. The rest are additions.

**Who is affected.** `unibox-api` and `conduit-api` must answer the new fields. A client that words every `UniboxRefusal` needs
a sentence for the new ones, and a fixture that builds one of these shapes whole needs `null` for each new field.

## The next minor after 0.246.0 — when an order is sent, and a product's details, in the shop

**What changed.** In `@iveri/contracts/commerce`, `CommerceAppProduct` gains the required `dispatchDays`, and
`CommerceTenantAdminOverviewView` the required part `toSend`. `CommerceRefusal` gains `send-by-closed` and
`send-by-out-of-range`. Everything else is an addition.

**Who is affected.** `commerce-storefront-api` and `commerce-tenant-admin-bff` must answer the new fields. A client that words every
`CommerceRefusal` needs a sentence for the new ones, and a fixture that builds a whole product needs `dispatchDays: null`.

## The next minor after 0.246.0 — taxi rides moved to another time, and a taxi company's working hours

**What changed.** In `@iveri/contracts/taxi`, `TaxiAppRide` and `TaxiBoardRide` gain the required `firstScheduledFor` and
`isMovable`. `TaxiRefusal` gains `company-closed` and `pickup-outside-hours`. The working hours, pause and move shapes are
additions.

**Who is affected.** `taxi-api` must answer the new fields. A client that words every `TaxiRefusal` needs a sentence for the
two new ones, and a fixture that builds a whole ride needs `firstScheduledFor: null` and `isMovable: false`.

## The next minor after 0.243.0 — a company no longer gives itself message credits

**What changed.** `UserPermission.MESSAGING_CREDIT_MANAGE` (`messaging:credit:manage`) is removed. The owner of every
company held it, so any company could grant itself credits. Its place is taken by the platform permission
`messaging:credit:manage-any`. `IveriProduct` gains `sms`.

**Who is affected.** `iveri-messaging-api`, whose grant route moves to the new permission, and `iveri-identity-api`, whose
roles lose the old one by migration. A table with an entry for every `IveriProduct` needs one for `sms`.

## The next minor after 0.241.0 — a dealer's containers, dates and jobs

**What changed.** In `@iveri/contracts/dealer-crm`, required fields join answers: `DealerCarRow.openWorkCount`;
`DealerCar.shipment` and `.openWorkCount`; `DealerCarDeadline.assigneeUserId`; `DealerCost.shipmentCostId`, `.shipmentId` and
`.workItemId`; `DealerTodayItem.shipmentId`, `.shipmentName`, `.workItemId` and `.assigneeUserId`; `DealerMyDeal.shipment` and
`.work`. `DealerDeadlineKind`, `DealerTodayKind` and `DealerRefusal` gain values. Everything else is an addition.

**Who is affected.** `dealer-crm-api` must answer the new fields. A client that maps every Today kind, date kind or refusal
needs a sentence for each new one, and fixtures of the types above need the new fields.

## The next minor after 0.241.0 — ratings from customers and one customer on several channels, in Unibox

**What changed.** In `@iveri/contracts/unibox`, `Conversation` gains the required `rating` and `Contact` the required
`sameCustomer`. `UniboxRefusal` gains `rating-already-asked` and `same-customer-limit-reached`, `UniboxNoteKind` gains
`rated`. The rating, report and same-customer shapes and `GetConversationsQuery.ratedAtMost` are additions.

**Who is affected.** A client that words every `UniboxRefusal` or `UniboxNoteKind` needs a sentence for the new ones. A
fixture that builds a whole `Conversation` needs `rating: null`, and a whole `Contact` needs `sameCustomer: []`.

## The next minor after 0.241.0 — posts for a circle and a cover over photographs, in Ezo

**What changed.** In `@iveri/contracts/social`, `SocialPost` gains the required `audience` and `cover`, `SocialSharedPost`
`cover`, `SocialScheduledPost` `audience` and `isCovered`, `SocialRelationship` `isInCircle`, and `SocialCaseEvidence`
`audience` and `isCovered`. `SocialCaseDecision` gains `cover`, and `SocialRefusal` gains `not-a-follower`, `circle-limit`,
`cover-needs-media`, `cover-by-staff` and `cover-not-possible`. Everything else is an addition.

**Who is affected.** A client that maps every `SocialCaseDecision` or `SocialRefusal` needs an entry for the new ones. A
fixture that builds one of these shapes whole needs the new fields (`everyone`, `null` and `false`). A client that does not
know `cover` shows a covered photograph as any other.

## The next minor after 0.241.0 — a gym's events, and a question to its members

**What changed.** In `@iveri/contracts/gym`, `GymRefusal` gains `member-closed`, `event-full`, `event-started`,
`event-called-off`, `event-places-taken`, `question-answered`, `question-closed` and `question-changed`. The event and question
shapes, their enums and limits are additions.

**Who is affected.** A client that maps every `GymRefusal` needs a sentence for the new ones. `member-closed` comes with a
403, not a 409.

## The next minor after 0.241.0 — what a parcel is like, and notices to couriers

**What changed.** In `@iveri/contracts/delivery`, `DeliveryBoardJob` gains the required `parcelSize`, `parcelCare` and
`parcelAsDescribed`; `DeliveryAppCourierOffer` and `DeliveryWebCourierOffer` gain the required `parcel`. `DeliveryRefusal`
gains `parcel-too-large`, `parcel-care-refused` and `notices-full`. Everything else is an addition.

**Who is affected.** The delivery BFFs build the offers and must fill `parcel`. A client that maps every `DeliveryRefusal`
needs a sentence for the new ones, and a fixture of a board job or an offer needs the new fields.

## The next minor after 0.241.0 — languages, and a call back at a chosen time, in the clinic

**What changed.** In `@iveri/contracts/clinic`, `ClinicStaffMember` and `PublicSpecialist` gain the required
`spokenLanguages`, `ClinicClient` gains `preferredLanguage`, and `ClinicAppointment` gains `clientPreferredLanguage` and
`specialistSpeaksIt`. `ClinicLead` gains `clientId`, `topic`, `callOn`, `callTimeOfDay`, `callFrom`, `callUntil`,
`callLanguage` and `unansweredCallsAt`. `ClinicRefusal` gains `callback-time-gone`, `callback-waiting` and
`callback-answered`. `ClinicSpokenLanguage`, `ClinicCallbackTopic`, the call back shapes and their limits are additions.

**Who is affected.** A client that maps every `ClinicRefusal` needs a sentence for the new ones. A fixture that builds one
of these shapes whole needs the new fields (`[]` for the lists and `null` for the rest).

## The next minor after 0.241.0 — an accounting firm's keeping times, exports and two-step sign-in

**What changed.** In `@iveri/contracts/finance-crm`, `FinanceCrmMe` gains the required `isTwoFactorMissing`; `FinanceCrmFirm`
gains the required `keepYears` and `closure`. `FinanceCrmRefusal` gains `two-factor-required`, `name-mismatch`,
`client-not-left`, `client-held`, `deletion-planned`, `deletion-started`, `too-many-exports`, `export-expired` and
`confirmed-in-future`; `FinanceCrmAccessAction` gains nine actions. Kept clients, deletions, exports, the firm's closure and
the backoffice's shapes are additions.

**Who is affected.** A client that maps every `FinanceCrmRefusal` or `FinanceCrmAccessAction` needs a sentence for the new
ones. `two-factor-required` comes with a 403 from every staff route except `GET /me`. A fixture of a firm or of `GET /me`
needs the new fields.

## The next minor after 0.240.0 — an event as a kind of Baasi message

**What changed.** In `@iveri/contracts/chat`, `ChatMessageKind` gains `event`. Every new field is optional.

**Who is affected.** A client that maps every `ChatMessageKind` needs an entry for it. Only Baasi's own groups hold events,
so a product's conversation never carries one; a client that does not know the kind can draw the message's `body`, which is
the event's title.

## The next minor after 0.240.0 — booking shared things and company events, in HR

Additions only: the `HrBookable…` and `HrBooking…` shapes with `HrBookableKind` and `HrBookingStatus`, the `HrEvent…`
shapes with `HrEventAudience`, `HrEventReply`, `HrEventStatus` and `HrEventsView`, and fourteen `HrRefusal` members
(`booking-…`, `bookable-closed`, `event-…`). A client that maps every `HrRefusal` needs a sentence for each.

## The next minor after 0.239.0 — dishes chosen ahead with a restaurant booking, and a problem with an order

**What changed.** In `@iveri/contracts/restaurant`, `RestaurantBranchSettings` (so `RestaurantBranch` too) and
`PublicRestaurantBranch` gain the required `reservationDishesEnabled`. `MyRestaurantReservation` gains `dishCount`,
`canChooseDishes` and `dishesSentAt`; `RestaurantReservation` gains `dishCount`, `dishesSentAt` and `dishesOrderId`.
`RestaurantDinerOrderLine` gains `id`, and `RestaurantDinerOrder` gains `canReportProblem`, `problemReportUntil` and
`problem`. `RestaurantRefusal` gains `dishes-ahead-off`, `dishes-ahead-closed`, `dishes-already-sent`,
`booking-not-seated`, `problem-report-closed` and `problem-already-reported`. Everything else is an addition.

**Who is affected.** A client that maps every `RestaurantRefusal` needs a sentence for the new ones. A fixture that builds
one of these shapes whole needs the new fields (`false`, `0` and `null`, and an `id` on each order line).

## The next minor after 0.239.0 — a gym's sauna or court booked by the slot, and lost property

**What changed.** In `@iveri/contracts/gym`, `GymRefusal` gains `facility-full`, `facility-day-limit`,
`facility-overlap`, `facility-paused`, `facility-slot-gone`, `facility-started`, `facility-has-bookings`,
`found-item-gone`, `found-item-promised`, `too-many-lost-reports` and `lost-report-closed`. The facility and lost property
shapes, their enums and limits are additions.

**Who is affected.** A client that maps every `GymRefusal` needs a sentence for the new ones.

## The next minor after 0.239.0 — asking a client to move a visit, and the day of the visit, in the clinic

**What changed.** In `@iveri/contracts/clinic`, `ClinicAppointment` gains the required `arrivedAt`, and `MyClinicAppointment`
the required `arrivedAt`, `canReportArrival`, `runningBehindMinutes` and `runningBehindSince`. `ClinicRefusal` gains
`move-request-closed`, `move-offer-changed` and `arrival-closed`. The move request and specialist delay shapes, their enums
and their limits are additions.

**Who is affected.** A client that maps every `ClinicRefusal` needs a sentence for the new ones. A fixture that builds a
whole visit needs `null` for the new times and minutes, and `false` for `canReportArrival`.

## The next minor after 0.237.0 — stored webhooks through a route, and snoozing told in full

**What changed.** In `@iveri/contracts/conduit`, `Delivery` gains the required `forwardId`. The forward of stored webhooks
(`RouteForward`, its preview, body, counts and refusals) is an addition. In `@iveri/contracts/unibox`,
`GetConversationsQuery.hideSnoozed`, `UniboxStatusChangedNote.snoozedUntil` and the snooze choices are additions.

**Who is affected.** A fixture that builds a whole `Delivery` needs `forwardId: null`.

## The next minor after 0.235.0 — questions about a product, and "tell me when it is back", in the shop

**What changed.** In `@iveri/contracts/commerce`, `CommerceRefusal` gains `questions-waiting-full`, `stock-alerts-full`,
`stock-alert-in-stock` and `email-not-confirmed`. The question and stock alert shapes, `ProductQuestionState` and their
limits are additions.

**Who is affected.** A client that maps every `CommerceRefusal` needs a sentence for the new ones.

## The next minor after 0.234.0 — when somebody can work, on the HR rota

**What changed.** In `@iveri/contracts/hr`, `HrShift`, `HrOpenShift` and `HrOpenShiftVolunteer` gain the required
`isOutsideAvailability`, `HrRota` the required `availability`, and `HrRotaOpenShift` the required `firstAskUntil`.
`HrSwapWarningKind` gains `outside-availability`. The availability shapes and `HrAvailabilityKind` are additions.

**Who is affected.** A client that words every `HrSwapWarningKind` needs a sentence for the new one. A fixture that builds
one of these shapes whole needs the new fields (`false`, an empty list and `null`).

## The next minor after 0.233.0 — what a colleague can help with, in the HR directory

**What changed.** In `@iveri/contracts/hr`, `HrDirectoryEntry` gains the required `skills` and `languages`. The languages,
their levels, a person's own lists and HR's view of them are additions.

**Who is affected.** A fixture that builds a whole directory entry needs both, empty lists if nothing else.

## The next minor after 0.232.0 — a gym class booked every week, and lockers

**What changed.** In `@iveri/contracts/gym`, `PublicGymSession` gains the required `repeatsWeekly` and `GymMyBooking` the
required `weeklyBookingId`. The weekly booking and locker shapes, their enums and limits, and five `GymRefusal` values
(`class-not-weekly`, `locker-taken`, `locker-out-of-use`, `locker-label-taken`, `locker-returned`) are additions.

**Who is affected.** A client that maps every `GymRefusal` needs a sentence for the new ones. A fixture that builds a
whole session or booking needs `repeatsWeekly: false` and `weeklyBookingId: null`.

## The next minor after 0.231.0 — a taxi ride carries the passenger's wishes, and a passenger marks drivers

**What changed.** In `@iveri/contracts/taxi`, `TaxiAppRide` and `TaxiBoardRide` gain the required `wishes`,
`TaxiAppDriverOffer` and `TaxiWebDriverOffer` the required part `wishes`, and `TaxiDriverPeriodTotals` the required
`preferredByPassengers` and `avoidedByPassengers`. The wish and driver mark shapes and the refusal `driver-marks-full` are
additions, as are the optional `excludedWorkerIds` and `preferredWorkerIds` of `CreateMobilityDispatchBody` in
`@iveri/contracts/mobility`.

**Who is affected.** A fixture that builds one of these shapes whole needs the new fields (an empty list, a view part and
null or `0`). A client that maps every `TaxiRefusal` needs the new one.

## The next minor after 0.231.0 — a clinic invites clients back, and says how to prepare

**What changed.** In `@iveri/contracts/clinic`, `ClinicTreatment` gains the required `returnAfterDays`,
`MyClinicAppointment` the required `preparation` and `ClinicClient` the required `returnRemindersEnabled`. The shapes of
an invitation to come back and the refusal `visit-not-completed` are additions.

**Who is affected.** A fixture that builds one of the three needs `returnAfterDays: null`, `preparation: null` or
`returnRemindersEnabled: true`. A client that words every `ClinicRefusal` needs one for `visit-not-completed`.

## The next minor after 0.230.0 — a delivery booked for later, and how to hand it over

**What changed.** In `@iveri/contracts/delivery`, `DeliveryJobStatus` gains `scheduled`, `DeliveryBoard` the required
`scheduled` list, `DeliveryBoardJob` and `DeliveryAppJob` the required `pickupAt`, `handoverWish` and
`handoverWishFollowed`, and `DeliveryTrackingView` the required `pickupAt`. `DeliveryHandoverWish` and the refusals
`pickup-time` and `wish-incomplete` are additions.

**Who is affected.** A client that maps every `DeliveryJobStatus` needs a label for `scheduled`. A fixture that builds one
of these shapes whole needs the new fields (null, or an empty list). A shop's or restaurant's job is never `scheduled`.

## The next minor after 0.228.0 — a Unibox thread opens at a message

**What changed.** In `@iveri/contracts/unibox`, `ConversationWithMessages` gains the required `newerCursor`. The message
search and answer times shapes are additions.

**Who is affected.** A fixture that builds a whole `ConversationWithMessages` needs `newerCursor: null`.

## The next minor after 0.226.0 — HR knows who is travelling for work, and people can ask HR a question

**What changed.** In `@iveri/contracts/hr`, `HrAttendanceState` gains `travelling`, `HrAttendanceToday` the required
`travellingCount`, `HrTimesheetDay`, `HrShift` and `HrMyWorkDay` the required `isOnTrip`, `HrWhoIsIn` and
`HrOccupancyDay` the required `travelling`, `HrTeamCalendar` the required `trips`, `HrExpenseClaim` the required `tripId`
and `tripDestination`, and `HrWaitingView` the required `teamTrips`. The trip and question shapes and the new refusals
are additions.

**Who is affected.** A client that maps every `HrAttendanceState` needs a label for `travelling`. A fixture that builds
one of these shapes whole needs the new fields (`false`, `0`, an empty list or null).

## The next minor after 0.226.0 — a post may share another post, and the Yard says where the reader left off

**What changed.** In `@iveri/contracts/social`, `SocialPost` gains the required `isShare`, `sharedPost` and
`viewerCanShare`, `SocialPreferences` gains `allowShares`, and `SocialCaseEvidence` gains `sharedPost`. The Yard answers a
`SocialYardPage`, a cursor page with `seenUntil`, also inside `SocialWebYardView.posts` and `SocialAppYardView.feed`.
`SocialActivityKind.POST_SHARED`, the three share refusals and `SocialYardNewPosts` are additions.

**Who is affected.** A fixture that builds a whole post, preferences, case evidence or Yard page needs the new fields
(`false`, null and `true`). A client that switches over every activity kind needs the new one.

## The next minor after 0.226.0 — a Conduit destination can be paused, and tested before anything is sent to it

**What changed.** In `@iveri/contracts/conduit`, `Destination` gains the required `pause`, `Delivery` the required
`isHeld` and `DeliveryBacklog` the required `held`. The pause, resume, held-deliveries and test-request shapes are
additions. `DeliveryStatus` is unchanged: a held delivery is still `pending`.

**Who is affected.** A fixture that builds a whole destination, delivery or backlog needs the new fields (null, `false`
and `0`).

## The next minor after 0.226.0 — an accounting firm's clients send papers

**What changed.** In `@iveri/contracts/finance-crm`, `FinanceCrmJob` gains the required `missingPaperCount`,
`FinanceCrmToday` gains `newPaperCount` and `overdueRequestCount`, and `FinanceCrmFirm` gains `paperReminderDays`.
`FinanceCrmAccessLogEntry` gains `actor`, `contactName`, `paperId` and `requestId`, and its `userId` can now be null: the
client's own people and somebody holding a request's link are in the log too. Papers, requests, the client's people, their
page and the link are additions.

**Who is affected.** A fixture that builds one of these whole needs the new fields. A log that looks up `userId` has to
name the actor when it is null.

## The next minor after 0.224.0 — Conduit signs deliveries and queues a destination's dead letters again

**What changed.** In `@iveri/contracts/conduit`, `Destination` gains the required `isSigned` and
`previousSigningSecretExpiresAt`. The signing-secret, dead-letter group and bulk redrive shapes are additions.

**Who is affected.** A fixture that builds a whole `Destination` needs the new fields (`false` and null).

## The next minor after 0.222.0 — a restaurant booking says its occasion and a late arrival; a bill can be joined

**What changed.** In `@iveri/contracts/restaurant`, `RestaurantReservation` and `MyRestaurantReservation` gain the
required `occasion`, `lateByMinutes` and `lateReportedAt`, `MyRestaurantReservation` also `canReportLate`, and
`RestaurantBill` gains `joinedInto`. The request fields and the new refusals are additions.

**Who is affected.** A fixture that builds a whole booking or bill needs the new fields (null, and `false`).

## The next minor after 0.220.0 — accepting a group's invitation may mean waiting

**What changed.** In `@iveri/contracts/chat`, `AcceptChatInvitationResponse.conversationId` is null when the group's
owners and admins let people in one by one and have not answered yet. `ChatDataExport` gains `joinRequests`. The other
additions (`isSelf`, `joinApproval`, `joinRequestCount`, `needsApproval`, `isWaiting`) are optional.

**Who is affected.** A client that opens the conversation an accepted invitation names must handle null: say that the
person has asked and is waiting. A fixture that builds a whole `ChatDataExport` needs the new list.

## 0.208.0 — Kvali says where a warehouse address comes from, checks declared against paid, and links by hand

**What changed.** In `@iveri/contracts/parcel`, a catalogue warehouse carries `addressSource`
(`ParcelWarehouseAddressSource`: `verified`, `not-published`, `demo`), `addressSourceUrl` and `addressReadOn`, also
optional on `SaveParcelWarehouseRequest`. `ParcelForwarderAccount.addresses` is now `ParcelAccountAddressView[]`
(filled lines, their `ParcelAccountAddressSource`, `isCopyable`, the household's own lines and the catalogue's), with
`SaveParcelAccountAddressRequest` for a household's own address. `Parcel` and `ParcelOrder` gain `paidDeclared`
(`ParcelPaidDeclared`, verdict `ParcelDeclaredCheck`), `ParcelDeclaration` gains `reference`, and
`PARCEL_LIMITS` the declared tolerance (200 minor lari or 3%). `ParcelLinkMethod` gains `hand`, with
`ParcelOrderCandidate` and `ParcelParcelCandidate` for the link searches. `ParcelRefusal` gains `nothing-to-link` and
`not-hand-linked`.

**Who is affected.** A client reading `ParcelForwarderAccount.addresses` as lines must read the view: copy
`lines` only when `isCopyable`. A client sending addresses in the save-account body now only chooses warehouses; the
lines are ignored and set through the new address route. Everything else is an addition.

## 0.207.0 — Kvali reads bank statements and shares costs between people

**What changed.** In `@iveri/contracts/parcel`, bank statement imports (`ParcelBankStatement` and its lines, columns,
presets and states) and shared costs (`ParcelCostSplit`, settlements) are additions. `ParcelLedgerEntry` gains the
optional `bankLineId` and `costSplitId`. `ParcelRefusal` gains `bank-file-unreadable`, `bank-mapping-invalid`,
`bank-line-settled`, `bank-entry-taken`, `cost-split-invalid` and `settlement-invalid`.

**Who is affected.** Nobody has to change: the new fields are optional. A client mapping every refusal to a message
needs the six new reasons.

**Moving across.** Nothing to do.

## 0.206.0 — a parcel's items go into stock whole or item by item

**What changed.** In `@iveri/contracts/parcel`, `ParcelLandedCostLine` gains the required `receivedQuantity`,
`ParcelLandedCost` the required `isSplitFixed`, and `ParcelBusiness` the required `arrivalsSince`. A parcel may now have
several stock receipts: a request names only the items it puts into stock, a preview may name none, and a later receipt
takes the units earlier ones left, sharing the costs as the first did (`ParcelRefusal.SPLIT_FIXED`, `split-fixed`, when
it gives its own split). `ParcelStockArrival`, `ParcelStockArrivalLine`, `ParcelStockArrivalQuery` and
`ParcelStockArrivalSummary` (arrived, not in stock yet) and `SaveParcelBusinessRequest.arrivalsSince` are additions.

**Who is affected.** `parcel-api`, which builds the three shapes, and any fixture that builds a `ParcelLandedCost` or a
`ParcelBusiness` by hand (`parcel-web-bff`, `parcel-web`). A client mapping every refusal to a message needs
`split-fixed`.

**Moving across.** A fixture sends `receivedQuantity: 0`, `isSplitFixed: false` and the business's creation day as
`arrivalsSince`.

## 0.205.0 — a stock receipt names a parcel's line by its order item

**What changed.** In `@iveri/contracts/parcel`, `ParcelStockReceiptLineRequest.parcelItemId` is now `orderItemId`, and
`ParcelLandedCostLine` drops `parcelItemId` (it keeps `orderItemId`). A parcel's items carry no id of their own on the
wire (`ParcelItem` names its `orderItemId`), and a parcel holds an order item once, so the order item names the line.

**Who is affected.** `parcel-api` and the clients building stock receipts (nothing released consumed 0.204.0's shape).

**Moving across.** Send each line's `orderItemId`, as `Parcel.items[].orderItemId` gives it.

## 0.204.0 — Kvali's reseller books and forwarder tracking

**What changed.** In `@iveri/contracts/parcel`, `ParcelMoneyAccount` gains the required `businessId`, and
`ParcelLedgerEntry` the required `businessId`, `saleId`, `saleReturnId` and `expenseId` (all `Nullable<UUID>`).
`ParcelLedgerKind` gains `sale`, `sale-refund` and `business-expense`; `ParcelAttachmentKind` gains `receipt`;
`ParcelRefusal` gains `stock-short`, `already-received`, `receipt-lines-invalid`, `split-invalid`, `rate-pending`,
`return-exceeded` and `not-a-business-account`. The business, product, stock, sale, expense and report shapes are
additions.

**Who is affected.** `parcel-api`, which builds both shapes, and any fixture that builds a `ParcelMoneyAccount` or a
`ParcelLedgerEntry` by hand (`parcel-web-bff`, `parcel-app-bff`, `parcel-web`, `parcel-app`). A client that maps every
ledger kind or refusal to a message key needs the new members.

**Moving across.** A household's own account and entry send `businessId: null`, and an entry no sale, return or expense
wrote sends `saleId`, `saleReturnId` and `expenseId` as `null`.

## 0.169.0 — Who may comment on one Ezo post

**What changed.** In `@iveri/contracts/social`, `SocialPost` gains the required
`postCommentAudience: Nullable<SocialCommentAudience>`, and `commentAudience` now names the audience in force on that
post (its own choice, or else the author's setting). `CreateSocialPostRequest.commentAudience` and
`UpdateSocialPostRequest.commentAudience` (nullable: back to the author's setting) are additions.

**Who is affected.** `social-api`, which builds `SocialPost`, and any fixture that builds one by hand (`social-web`,
`social-app`, `social-tenant-admin-web`).

**Moving across.** A post that follows its author's setting sends `postCommentAudience: null`.

## 0.168.0 — Days a gym branch is closed

**What changed.** In `@iveri/contracts/gym`, `PublicGymBranch` gains the required
`closures: PublicGymBranchClosure[]`. `GymBranchClosure`, `CreateGymBranchClosureRequest`,
`GYM_BRANCH_CLOSURE_MAX_DAYS` and `GymRefusal.CLOSED_DAY` are additions.

**Who is affected.** `gym-api`, and any fixture that builds a `PublicGymBranch` (`gym-web`, `gym-app`).

**Moving across.** A branch with no closed days ahead sends `closures: []`.

## 0.166.0 — A clinic can pause online booking after repeated no-shows; days a restaurant branch is closed; delivery's per-courier report

**What changed.** In `@iveri/contracts/clinic`, `ClinicProfile` gains the required `bookingNoShowLimit`,
`bookingNoShowWindowDays` and `bookingNoShowPauseDays` (optional on `SaveClinicProfileRequest`), and `ClinicClient` and
`MyClinicBookingStatus` the required `bookingPausedUntil: Nullable<IsoDateTime>`. `ClinicRefusal.BOOKING_PAUSED` is an
addition. In `@iveri/contracts/delivery`, `DeliveryCourierPeriodTotals` and `DeliveryCourierReport` are additions.

**Who is affected.** `clinic-api`, and any fixture that builds a `ClinicProfile`, `ClinicClient` or
`MyClinicBookingStatus` by hand (`clinic-web`, `clinic-app`, `clinic-tenant-admin-web`). Delivery's consumers are not.

**Moving across.** A clinic that has not turned the pause on sends the three numbers as `0`; a client who is not paused
sends `bookingPausedUntil: null`.

### Days a restaurant branch is closed

**What changed.** In `@iveri/contracts/restaurant`, `PublicRestaurantBranch` gains the required
`closures: PublicRestaurantBranchClosure[]`. `RestaurantBranchClosure`, `CreateRestaurantBranchClosureRequest` and
`RestaurantRefusal.CLOSED_ON_DAY` are additions.

**Who is affected.** `restaurant-api`, and any fixture that builds a `PublicRestaurantBranch` (`restaurant-web`,
`restaurant-app`).

**Moving across.** A branch with no closed days ahead sends `closures: []`.

## 0.165.0 — Ezo hidden words and a pinned comment; gym class ratings; a taxi company's reply

### Gym class ratings

**What changed.** In `@iveri/contracts/gym`, `GymMyBooking` gains the required `rating: Nullable<GymClassRating>` and
`ratingOpenUntil: Nullable<IsoDateTime>`. The sales and rating reports are additions.

**Who is affected.** `gym-api`, and any fixture that builds a `GymMyBooking` (`gym-web`, `gym-app`).

**Moving across.** A booking with no rating and no open window sends both as `null`.

### Taxi

**What changed.** In `@iveri/contracts/taxi`, `TaxiRideIssue` gains the required `reply: Nullable<string>`.

**Who is affected.** `taxi-api`, and any fixture that builds a `TaxiRideIssue`.

**Moving across.** An issue the company resolved without a reply, or has not resolved, sends `reply: null`.

### Hidden words and a pinned comment on Ezo

**What changed.** In `@iveri/contracts/social`, `SocialComment` gains the required `isPinned` and `isHidden`, and
`SocialPreferences` the required `hiddenWords: string[]`. `SOCIAL_LIMITS.HIDDEN_WORDS_MAX` and `HIDDEN_WORD_MAX` are
additions.

**Who is affected.** `social-api`, which builds both shapes, and any fixture that builds a `SocialComment` or
`SocialPreferences` by hand (`social-web`, `social-app`).

**Moving across.** A comment nobody pinned or held back sends both flags `false`; a member with no hidden words sends `[]`.

## 0.163.0 — A cancelled dispatch says who cancelled it and why

**What changed.** In `@iveri/contracts/conduit`, `Dispatch` gains the required `cancelledByUserId: Nullable<UUID>` and
`cancelReason: Nullable<string>`; `CancelDispatchBody` takes an optional `reason`. `conduit:dispatch:operate-any` is a
platform permission, outside `ALL_USER_PERMISSIONS`. `UniboxRefusal.ORIGINAL_STILL_SENDING` is an addition.

**Who is affected.** `conduit-api`, which builds `Dispatch`, and any fixture that builds one by hand
(`conduit-tenant-admin-web`'s specs). `iveri-identity-api` must take this release before the permission can be granted.

**Moving across.** A dispatch nobody cancelled sends both fields as `null`.

## 0.162.0 — A clinic branch can be closed for days

**What changed.** In `@iveri/contracts/clinic`, `PublicBranch` gains the required `closures` list. The closure shape and
`ClinicRefusal.BRANCH_CLOSED` are additions.

**Who is affected.** `clinic-api`, which builds `PublicBranch`, and any fixture that builds one by hand.

**Moving across.** A branch with no closed days sends `closures: []`.

## 0.161.0 — A restaurant can pause online booking after repeated no-shows

**What changed.** In `@iveri/contracts/restaurant`, `RestaurantProfile` gains the required `bookingNoShowLimit`,
`bookingNoShowWindowDays` and `bookingNoShowPauseDays` (numbers, `0` is off), and `RestaurantCustomer` gains the required
`bookingPausedUntil: IsoDateTime | null`. The profile update body takes the three as optional fields.

**Who is affected.** `restaurant-api`, which builds both, and any fixture that builds them by hand.

**Moving across.** A restaurant that has not turned the pause on sends `0` for all three, and a customer who is not
paused sends `bookingPausedUntil: null`.

## 0.160.0 — Gym desk sales; the Unibox note for a message the AI agent left

**What changed.** In `@iveri/contracts/gym`, `GymTakingsReport` gains the required `salesNetMinor: number`. The gym
product and sale shapes and the Unibox note kind are additions only.

**Who is affected.** `gym-api`, which builds the takings report, and any fixture that builds one by hand.

**Moving across.** A day with no desk sales sends `salesNetMinor: 0`.

## 0.159.0 — Taxi ride issues and a per-driver report; Ezo archives a post

**What changed.** In `@iveri/contracts/social`, `SocialPost` gains the required `archivedAt: Nullable<IsoDateTime>`.
The taxi shapes are additions only.

**Who is affected.** `social-api`, which builds `SocialPost`, and any fixture that builds one by hand.

**Moving across.** A post that is not archived sends `archivedAt: null`.

### Ezo archives a post, and an edit can describe its photographs again

**What changed.** In `@iveri/contracts/social`, `SocialPost` gains the required `archivedAt: Nullable<IsoDateTime>`.
New: `UpdateSocialPostMedia` and the optional `UpdateSocialPostRequest.media`.

**Who is affected.** `social-api`, which builds `SocialPost`, and any fixture that builds one by hand.

**Moving across.** A post not archived sends `archivedAt: null`.

## 0.158.0 — A restaurant says why a delivery came back

**What changed.** In `@iveri/contracts/restaurant`, `RestaurantOrder` gains the required
`deliveryUndeliveredReason: DeliveryUndeliveredReason | null` and `deliveryUndeliveredNote: string | null`, and
`RestaurantDinerOrder` gains the required `deliveryUndeliveredReason`.

**Who is affected.** `restaurant-api`, which builds both, and any fixture that builds them by hand.

**Moving across.** An order whose delivery came back carries the courier's reason; every other order sends `null`.

## 0.156.0 — A courier who cannot deliver brings the parcel back

**What changed.** In `@iveri/contracts/delivery`, `DeliveryJobStatus` gains `returning` and `returned`, the board job
gains `undeliveredAt`, `undeliveredReason`, `undeliveredNote` and `returnedAt`, and `DeliveryDailyTotals` gains the
required `returned` count. New: `DeliveryUndeliveredReason`.

**Who is affected.** `delivery-api`, which builds these; and every service that maps a delivery job's status:
`commerce-api` and `restaurant-api` read an unknown status as "searching" until they map the two new ones.

**Moving across.** Map `returned` to the courier never having delivered (undeliverable) and `returning` to a parcel
still on the road; a day with no returns sends `returned: 0`.

## 0.155.0 — Gym challenges, polls and forwarding in Baasi, restaurant booking moves, clinic review replies, Ezo pins

**What changed, beyond the Ezo section below.** `@iveri/contracts/chat`: `ChatMessage` gains the required
`poll: Nullable<ChatPoll>` and `isForwarded: boolean`. `@iveri/contracts/clinic`: `ClinicReview` and `PublicReview` gain
the required `reply: Nullable<ClinicReviewReply>`. `@iveri/contracts/restaurant`: `MyRestaurantReservation` gains the
required `canMove: boolean`, and `RestaurantReservation` the required `guestHistory`. Gym challenges are additions only.

**Who is affected.** `chat-api` and every `@iveri/chat-kit` fixture that builds a `ChatMessage`; `clinic-api`;
`restaurant-api`; and any fixture that builds these by hand.

**Moving across.** A message without a poll sends `poll: null` and `isForwarded: false`; a review nobody answered sends
`reply: null`; a booking that cannot move sends `canMove: false`; a guest with no history sends `guestHistory: null`.

### Ezo pins posts to a profile and lets a member choose who may comment

**What changed.** In `@iveri/contracts/social`, `SocialPost` gains the required `commentAudience: SocialCommentAudience`,
`viewerCanComment: boolean` and `pinnedAt: Nullable<IsoDateTime>`, and `SocialPreferences` gains the required
`commentAudience: SocialCommentAudience`. New: `SocialCommentAudience`, `SocialRefusal.COMMENTS_LIMITED`
(`comments-limited`), `SocialRefusal.PIN_LIMIT` (`pin-limit`) and `SOCIAL_LIMITS.PINNED_POSTS_MAX` (3).

**Who is affected.** `social-api`, which builds both, and any fixture that builds them by hand.

**Moving across.** A post nobody pinned sends `pinnedAt: null`; a member who chose nothing has `commentAudience:
'everyone'`. A visitor with no account reads `viewerCanComment: false`.

## 0.154.0 — A failed Unibox reply can be sent again

**What changed.** In `@iveri/contracts/unibox`, `Message` gains the required `resendOfMessageId: Nullable<UUID>`.

**Who is affected.** `unibox-api`, which builds it, and any fixture that builds a `Message` by hand.

**Moving across.** A message that is not a resend sends `resendOfMessageId: null`.

## 0.151.0 — An in-app notification can open a page

**What changed.** In `@iveri/contracts/notification`, `InAppNotification` gains the required `link: Nullable<string>`.

**Who is affected.** `iveri-notification-api`, which builds it, and any fixture that builds it by hand.

**Moving across.** A notification that points nowhere sends `link: null`.

## 0.150.0 — Polls on Ezo posts

**What changed.** In `@iveri/contracts/social`, `SocialPost` gains the required `poll: Nullable<SocialPoll>`, and a
case's post evidence gains the required `poll: Nullable<SocialCaseEvidencePoll>`.

**Who is affected.** `social-api`, which builds both, and any fixture that builds them by hand.

**Moving across.** A post without a poll sends `poll: null`; so does the evidence of a reported post without one.

## 0.149.0 — A gym member chooses their place in a class

**What changed.** In `@iveri/contracts/gym`, `GymRoom`, `GymSession` and `PublicGymSession` gain the required
`placeChoice: boolean` and `placeColumns: Nullable<number>`, and `GymMyBooking` gains the required `canChangePlace:
boolean`.

**Who is affected.** `gym-api`, which builds all of these, and any fixture that builds them by hand.

**Moving across.** A room where members do not choose sends `placeChoice: false` and `placeColumns: null`; a booking
that cannot move sends `canChangePlace: false`.

## 0.146.0 — A clinic can give a deposit back when a client cancels in time

**What changed.** In `@iveri/contracts/clinic`, `ClinicProfile` gains the required `depositRefundCutoffHours:
Nullable<number>` and `takesDeposits: boolean`; `PublicClinic` gains `depositRefundCutoffHours`; `ClinicAppointment`
and `MyClinicAppointment` gain `depositOnCancel: Nullable<ClinicDepositOnCancel>`; `ClinicOnlineRefund` gains
`origin: ClinicOnlineRefundOrigin`. New: `MyClinicCancellation`, `ClinicCancellationDeposit`, and the optional
`SaveClinicProfileRequest.depositRefundCutoffHours`.

**Who is affected.** `clinic-api`, which builds all of these, and any fixture that builds them by hand.

**Moving across.** A clinic that gives nothing back automatically sends `depositRefundCutoffHours: null`; a visit
nobody decided anything for sends `depositOnCancel: null`; every refund asked at the desk is `origin: 'desk'`.

## 0.137.0 — A gym plan carries free guest visits

**What changed.** In `@iveri/contracts/gym`, `GymPlan` gains a required `guestVisitsPerMonth: number` (optional on the
create and update requests), and `GymMembership` gains the required `guestVisitsPerMonth`, `guestVisitsUsedThisMonth`
and `guestVisitsResetOn: Nullable<string>`. New: `GymGuestVisit`, `RecordGymGuestVisitRequest`, and the
`GymRefusal` members `guest-passes-used` and `guest-pass-not-current`.

**Who is affected.** `gym-api`, which builds both shapes, and any fixture that builds a plan or a membership by hand.

**Moving across.** A plan with no allowance sends `guestVisitsPerMonth: 0`, and its memberships send
`guestVisitsResetOn: null`. A client's refusal table maps the two new reasons or lets them fall back to the API text.

## 0.136.0 — A person's email address says whether it is confirmed

**What changed.** In `@iveri/contracts/identity`, `Principal` (and so `AuthSession.principal`) gains a required
`emailVerifiedAt: Nullable<IsoDateTime>`. New request bodies: `RegisterShopperBody` (with an optional `localeCode` for
the confirmation email), `RequestEmailConfirmationBody` (`POST /auth/me/email-confirmation`) and `ConfirmEmailBody`
(`POST /auth/email-confirmation/confirm`).

**Who is affected.** `iveri-identity-api`, which builds the principal, and any fixture that builds a principal by hand.

**Moving across.** An API key and an unconfirmed person send `emailVerifiedAt: null`. A client that sends anything
personal to the address (an order confirmation, a receipt) waits until it is set.

## 0.113.0 — A gym session says who gave up its one place

**What changed.** In `@iveri/contracts/gym`, `GymSession` (and so `GymSessionDetail` and `GymMemberBooking.session`)
gains a required `cancelledBy: Nullable<GymSessionCancelledBy>`, with the new enum `GymSessionCancelledBy`
(`member`, `gym`). It is set when giving up a personal session's one place called the session off. `cancelReason` is
now only what a person typed when calling a session off, and is null in that case.

**Who is affected.** `gym-api`, which builds the shape, and any fixture that builds a session by hand in the gym apps.

**Moving across.** A session nobody gave up sends `cancelledBy: null`. A client shows `cancelledBy` in its own words
and never matches the English text `gym-api` used to write into `cancelReason`.

## 0.112.0 — A clinic visit says when it was cancelled

**What changed.** In `@iveri/contracts/clinic`, `ClinicAppointment` and `MyClinicAppointment` gain a required
`cancelledAt: Nullable<IsoDateTime>`, set when a visit is cancelled by anybody or released by a deposit that went unpaid.

**Who is affected.** `clinic-api`, which builds both shapes, and any fixture that builds a visit by hand in the clinic
apps.

**Moving across.** A visit that has not been cancelled sends `cancelledAt: null`. A deposit is late only when
`depositPaidAt` is after `cancelledAt`; a visit paid and then cancelled is not.

## 0.109.0 — An Ezo post can carry a short video

**What changed.** In `@iveri/contracts/social`, `SocialPost` gains a required `video: SocialVideo | null`, and
`SocialCaseEvidence` a required `videos: SocialCaseVideo[]`. New: `SocialVideoState`, `SocialVideo`,
`SocialVideoUpload`, `SocialCaseVideo`, `SocialCaseVideoView`, `SOCIAL_VIDEO_MIME_TYPES`,
`SOCIAL_LIMITS.VIDEO_BYTES_MAX` and `VIDEO_SECONDS_MAX`, and four `SocialRefusal` members (`video-unreadable`,
`video-too-large`, `video-too-long`, `post-media-mixed`).

**Who is affected.** `social-api`, which builds both shapes; the social apps' post and case fixtures; and any `switch`
over `SocialRefusal` that has to name every member.

**Moving across.** A post with no video sends `video: null`; evidence with none sends `videos: []`.

## 0.108.0 — Mentions, pinned messages, group descriptions and a call history in Baasi

**What changed.** `ChatMessage` gains two required fields: `mentions` (the people it names with `@`) and `pinnedAt`.
`ChatConversationSummary` gains `unreadMentionCount` and `onlyAdminsCanSend`; `ChatConversation` gains `description`,
`pinnedMessages` and `canPinMessages`. `ChatRefusal` gains `ADMINS_ONLY` and `MESSAGE_PIN_LIMIT`. New:
`ChatMention`, `ChatPinnedMessage`, `ChatCallDirection`, `ChatCallHistoryEntry`, `ChatCallHistoryPage`,
`ChatCallHistoryQuery`, and the limits `CHAT_MENTIONS_PER_MESSAGE`, `CHAT_PINNED_MESSAGE_LIMIT` and
`CHAT_GROUP_DESCRIPTION_MAX_LENGTH`. `SendChatMessageRequest` and `EditChatMessageRequest` take an optional
`mentionUserIds`; `UpdateGroupChatRequest` an optional `description` and `onlyAdminsCanSend`.

**Who is affected.** `chat-api`, which builds every one of these, and any test fixture that builds a message or a
conversation by hand (`@iveri/chat-kit`'s).

**Moving across.** A message with no mentions is `mentions: []`, `pinnedAt: null`; a conversation is
`unreadMentionCount: 0`, `onlyAdminsCanSend: false`, `description: null`, `pinnedMessages: []`,
`canPinMessages` as its people may send.

## 0.107.0 — A clinic can ask for a deposit online

**What changed.** In `@iveri/contracts/clinic`, `ClinicAppointment` and `MyClinicAppointment` gain four required fields:
`depositStatus` (the new `ClinicDepositStatus`), `depositMinor`, `depositExpiresAt` and `depositPaidAt`.
`ClinicTreatment` and `PublicTreatment` gain a required `depositMinor: number | null`, and the treatment requests an
optional one. `ClinicTakingsLine` gains a required `onlineMinor`, and `ClinicPaymentMethod` gains `online`, a deposit a
client paid on the bank's page, whose ledger line has no `recordedByName`. `MyClinicDeposit` is the shape of a client's
own deposit route.

**Who is affected.** `clinic-api`, which builds all of them; the clinic apps' fixtures; and any `switch` over
`ClinicPaymentMethod` that has to name every member.

**Moving across.** A visit with no deposit is `not_required`, `0`, `null`, `null`. A treatment with none is `null`.

## 0.105.0 — A diner and the restaurant's staff can message each other about an order

**What changed.** `RestaurantOrder` and `RestaurantDinerOrder` in `@iveri/contracts/restaurant` gain a required
`chatConversationId: UUID | null`: the Baasi conversation about a takeaway or delivery order a signed-in diner placed.
`RestaurantOrderChat`, `RestaurantOrderChatStanding`, `RestaurantOrderChatStaffMember` and `RestaurantOrderChatStaff`
are the shapes of the staff routes under `/orders/chat` and `/orders/:orderId/chat`.

**Who is affected.** `restaurant-api`, which builds both orders, and any test fixture in the restaurant apps that types
one.

**Moving across.** Set it, or `null` where there is no conversation to offer.

## 0.104.0 — Calls in groups

**What changed.** `ChatCall` gains three required fields: `isGroup`, `title` (the group's title in a group call, null
between two people) and `maxParticipants`. `ChatRefusal` gains `CALL_FULL`, refused when a group call already holds
as many people as it takes. `CALLS_OFF` no longer covers every group: a group's people may call.

**Who is affected.** `chat-api`, which builds a `ChatCall`, and any test fixture that builds one by hand
(`@iveri/chat-kit`'s).

**Moving across.** Set the three fields; a call between two people is `isGroup: false`, `title: null`,
`maxParticipants: 2`.

## 0.102.0 — A gym member and their trainer can message each other

**What changed.** `GymBooking` and `GymMyBooking` in `@iveri/contracts/gym` gain a required
`chatConversationId: Nullable<UUID>`: the Baasi conversation between a member and the trainer of a personal session.
It is filled only for one of those two people asking (the member's own bookings, the trainer's roster), and is null
for a class.

**Who is affected.** `gym-api`, which builds both, and any test fixture in the gym apps that types one.

**Moving across.** Set it, or `null` where there is no conversation to offer.

## 0.100.0 — Identity emails its own invitations and password resets, and Conduit is metered

**What changed.** A platform permission, `notification:send-any`, joins `PLATFORM_PERMISSIONS`, and
`SubmitNotificationBody` gains an optional `tenantId` behind it (option D of the cross-tenant memo).
`@iveri/contracts/identity` gains `RequestPasswordResetBody` and `ConfirmPasswordResetBody`.
`@iveri/contracts/conduit` gains `ConduitUsageMetric` and `ConduitUsage`. **`CreatedPlatformTenant.ownerInvitationToken`
and `HrInvitation.invitationToken` are now nullable**, and `CreatedPlatformTenant` gains a required
`isOwnerInvitationEmailSent`: identity now emails an invitation itself and returns the token only when it could not.

**Who is affected.** `iveri-identity-api`, which builds a `CreatedPlatformTenant`; `iveri-backoffice-web`, which shows the
owner's link; `hr-api`, which builds an `HrInvitation`; and anything that renders an invitation link from either.

**Moving across.** Build a link only when the token is not null, and say the email was sent when it is.

## 0.96.0 — A rotated signing secret keeps signing for a while

**What changed.** `@iveri/contracts/conduit`: `Connection` gains a required `previousSigningSecretExpiresAt`, and
`UpdateConnectionBody` an optional `previousSigningSecretValidForSeconds` (at most `MAX_SIGNING_SECRET_OVERLAP_SECONDS`,
seven days). While an overlap lasts, a `stripe-v1` header carries one `v1=` per live secret, the newest first.
`@iveri/contracts/chat`: `ChatAppWebhook` gains a required `previousSecretExpiresAt`.

**Who is affected.** Whatever builds a `Connection` or a `ChatAppWebhook`: `conduit-api`, `chat-api`, and any fixture
of one in a panel.

**Moving across.** Set the new field to `null` where nothing was rotated.

## 0.95.0 — Usage, plans and invoices for Baasi apps, and a request that names the company it acts for

**What changed.** Two platform permissions, `billing:usage:record-any` and `billing:usage:read-any`, join
`PLATFORM_PERMISSIONS`: a request names the company it acts for in `tenantId`, and only a credential in Iveri's operator
workspace may hold them. A new entry point, `@iveri/contracts/billing`, carries `UsageSummary`, `UsagePlan`,
`UsageLimits`, `UsageInvoice`, `RecordUsageRequest`, `AssignUsagePlanRequest`, `UsagePlanAssignment`,
`BillingInvoiceStatus` and `USAGE_LIMIT_REACHED_REASON`. `@iveri/contracts/chat` gains `ChatUsageMetric`, `ChatAppUsage`
and **`ChatRefusal.USAGE_LIMIT`**.

**Who is affected.** An exhaustive map over `ChatRefusal` (a client translating every refusal) no longer compiles until it
names the new member.

**Moving across.** Give `usage-limit-reached` a string: the app's plan does not allow this this month.

## 0.89.0 — Baasi tells an app's server what happened, and pushes with the app's own keys

**What changed.** `@iveri/contracts/chat` gains the webhook shapes (`ChatAppWebhook`, `CreateChatAppWebhookRequest`,
`UpdateChatAppWebhookRequest`, `CreatedChatAppWebhook`, `ChatAppWebhookDelivery`, `ChatWebhookPayload` and one data type
per `ChatWebhookEvent`), `ChatWebhookDeliveryStatus`, the push credential shapes (`ChatAppPushCredential`,
`PutChatApnsCredentialRequest`, `PutChatFcmCredentialRequest`, `ChatPushCredentialKind`), `ChatPushTokenKind` and an
optional `tokenKind` on `RegisterChatDeviceRequest`, and the console's lists (`ChatAppUsersPage`,
`ChatAppConversationSummary`, `ChatAppConversationsPage`). **`ChatAppUser` gains a required `lastActiveAt`.**

**Who is affected.** Whatever builds a `ChatAppUser`: `chat-api`, and any fixture of one.

**Moving across.** Set `lastActiveAt: null` on a user nobody has seen yet.

**0.88.0 was cut from a `main` that lacked the HR shapes of 0.85.0 to 0.87.1**, which had been released from their
branches; 0.89.0 carries both, so move from 0.87.x or 0.88.0 straight to it.

## 0.88.0 — Conduit signs requests

**What changed.** `ConnectorAuthType` gains `hmac-signature`: every request is signed with the connection's `secret`
credential (`CONNECTOR_CREDENTIAL_SECRET`) over the exact bytes sent and the attempt's own timestamp.
`ConnectorAuthManifest` gains `signature: Nullable<ConnectorRequestSignature>` (`{ header, format }`), and
`ConnectorSignatureFormat` has one member, `stripe-v1`: `t=<unix seconds>,v1=<lowercase hex HMAC-SHA256 of
"<t>.<raw body>">`.

**Who is affected.** Whatever builds a `ConnectorAuthManifest` (`conduit-api` and `conduit-admin-web`'s connector form
and fixtures), and every exhaustive map over `ConnectorAuthType`.

**Moving across.** Set `signature: null` on every manifest that does not sign, and give `hmac-signature` an entry
wherever a `Record<ConnectorAuthType, …>` is kept.

## 0.83.0 — Conduit connects to Google and Slack

**What changed.** `ConnectorAuthType` gains `oauth2-authorization-code` (a consent flow with PKCE) and
`oauth2-jwt-bearer` (a service account acting as a named user). `ConnectorAuthManifest` gains
`authorizationUrl`, `authorizationParams`, `personAuthorizationParams`, `tokenObjectPaths` and
`subjectVariable`; `ConnectorOperation` gains `alreadyAppliedStatuses`; `ConnectorRetryPolicy` gains
`successBodyField`. `Connection` gains `ownerUserId` and `connectedAt`, `Dispatch` gains `ownerUserId`
and `authSubject`, and `SubmitDispatchBody` takes `onBehalfOfUserId`. `StartConnectBody`,
`ConnectStart`, `ConnectAttempt`, `ConnectAttemptStatus` and `GetConnectionsQuery` are new.

**Who is affected.** Whatever builds a `ConnectorOperation`, a `ConnectorRetryPolicy`, a `Connection` or
a `Dispatch` — `conduit-api` and `conduit-admin-web`'s connector form and fixtures — and every
exhaustive map over `ConnectorAuthType`.

**Moving across.** Set `alreadyAppliedStatuses: []` on an operation and `successBodyField: null` on a
retry policy unless the provider needs them; set `ownerUserId: null` and `connectedAt: null` on a
connection and `ownerUserId: null`, `authSubject: null` on a dispatch. Give the two new auth types an
entry wherever a `Record<ConnectorAuthType, …>` is kept.

## 0.82.1 — a server names a participant by the app's own id

**What changed.** `OpenServerChatRequest` takes `ServerChatParticipant`s, whose `userId` is any string of the app's,
where 0.82.0 had reused the embed participant and typed it as a Baasi uuid. Nothing else moved.

## 0.82.0 — Baasi inside other companies' apps

**What changed.** `chat:app:manage` lets a company's staff run Baasi apps; `ChatApp`, its secrets, the server API's
users, tokens and export, and `ChatSocketTicket` describe them. `ChatPersonCard`, `ChatProfile` and `ChatStaffPerson`
carry `externalId`, the app's own id for a person, null for everybody signed in through Iveri. `StartDirectChatRequest`,
`CreateGroupChatRequest` and `AddChatMembersRequest` take either Baasi ids or an app's own ids, so their id fields are
now optional.

**Who is affected.** Whatever builds a person card, a profile or a staff person (`chat-api`, the fixtures in
`@iveri/chat-kit`), and whatever reads `userId`, `memberUserIds` or `userIds` off those requests.

**Moving across.** Set `externalId: null` where a card, a profile or a staff person is built for an Iveri user. Send
the requests as before.

## 0.81.0 — a product can open a group

**What changed.** `OpenEmbeddedChatRequest.isGroup` lets a product say a conversation is a group, such as an
HR team, and `ChatConversationSummary.isGroup` reports it, true as well for every Baasi group. A product's
conversation that held exactly two people used to be drawn as one person talking to the other.

**Who is affected.** Whatever builds a `ChatConversationSummary` or a `ChatConversation`, where `isGroup` is now
required: `chat-api` and the fixtures in `@iveri/chat-kit`.

**Moving across.** Set `isGroup` where the summary is built. A product sends it only for a conversation of many.

## 0.80.0 — Ezo's inbox event goes

**What changed.** `RealtimeEventType.SOCIAL_INBOX_UPDATED` is removed. It announced a change to Ezo's own
inbox, which has not existed since 0.75.0: Baasi holds Ezo's conversations and its own realtime service
tells a member about them. Nothing published or subscribed to the event.

**Who is affected.** `iveri-realtime`, whose exhaustive event-to-resource table names it.

**Moving across.** Delete the entry. `SOCIAL_ACTIVITY_UPDATED` is unchanged.

## 0.75.0 — Ezo's messages move to Baasi

**What changed.** Ezo keeps every rule about who may message whom, and Baasi, Iveri's messenger, holds
the conversations. So `@iveri/contracts/social` no longer describes a conversation or a message:

- `SocialConversation`, `SocialMessage`, `SocialMessagePreview` and `SendSocialMessageRequest` are
  removed. `POST /conversations` answers `SocialConversationHandle`, the Baasi conversation id, and the
  thread is read and written through `@iveri/chat-kit` and the `chat` entry point.
- `SocialReportTarget.MESSAGE` is removed. A message is reported to Baasi and worked in Baasi's queue.
- `SocialRefusal.MESSAGE_EMPTY` is removed and `SocialRefusal.MESSAGING_UNAVAILABLE` added, for a
  deployment that cannot reach Baasi.
- `SocialMe.unreadMessageCount`, `SocialUnreadCounts.messages` and `SocialPreferences.emailOnMessage`
  are removed. Ezo no longer sees a message arrive, so it can neither count one nor email about one; the
  kit's inbox carries the unread count.
- `SocialCaseEvidence.context`, `SocialCaseMessageContext` and `SOCIAL_LIMITS.MESSAGE_MAX` are removed with
  the message report.

**Who is affected.** `social-api`, `social-web`, `social-app` and `social-admin-web`.

**Moving across.** Open a conversation through `social-api` and hand the id to the kit. A moderation
screen drops its `message` row; a case of that kind cannot be created any more.

## 0.39.0 — ESM-only

**What changed.** The package is published as native ES modules only: `"type": "module"`, one
build in `dist/`, and an `exports` map whose every entry offers `types` and `default`. The
CommonJS build (`dist/cjs`), the `import`/`require` condition pair and the `typesVersions` block
are removed. No type or enum changed.

**Who is affected.** A consumer compiling with `moduleResolution: node` (`node10`) no longer sees
the subpath types (`@iveri/contracts/conduit` and the rest) — TypeScript 6 refuses that setting
anyway. Nothing else should notice.

**Moving across.**

- A NestJS service or other Node code: compile with `module`/`moduleResolution: nodenext` — the
  `@iveri/tsconfig/node.json` and `nest.json` presets from 0.2.0 set both.
- A Vite or Expo app: `moduleResolution: bundler`, which they already use.
- Under `verbatimModuleSyntax` an interface or type alias must be imported with `import type`;
  the enums (`UserPermission`, `ErrorCode`, every `…Status`) are values and are imported normally.
