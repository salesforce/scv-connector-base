import { CallInfo, Contact, ParticipantResult } from '../../ts-declaration/types';

declare const callInfo: CallInfo;
declare const contact: Contact;
const options = { initialCallHasEnded: true, callInfo, phoneNumber: '123', contact };

const result = new ParticipantResult(options);
new ParticipantResult({ ...options, connectionId: 'leg' });
new ParticipantResult({ ...options, callId: 'call' });

// @ts-expect-error The call ID can be absent.
result.callId.toUpperCase();
// @ts-expect-error Without either ID, there is no fallback connection ID.
result.connectionId.toUpperCase();
// @ts-expect-error A supplied call ID must be a string.
new ParticipantResult({ ...options, callId: 1 });
