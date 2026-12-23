/*
 * Copyright (c) 2021, salesforce.com, inc.
 * All rights reserved.
 * SPDX-License-Identifier: BSD-3-Clause
 * For full license text, see the LICENSE file in the repo root or https://opensource.org/licenses/BSD-3-Clause
 */

// Compile with strictNullChecks against the package's public declarations.
import { Contact, PhoneCall, PhoneCallAttributes } from '../..';

const call = new PhoneCall({ callId: 'example' });
new PhoneCall({ callId: 'example', contact: null, callAttributes: null });

// @ts-expect-error The constructor may leave contact unset.
const contact: Contact = call.contact;
// @ts-expect-error The constructor stores null or undefined as supplied.
const attributes: PhoneCallAttributes = call.callAttributes;

const maybeContact: Contact | undefined = call.contact;
const maybeAttributes: PhoneCallAttributes | null | undefined = call.callAttributes;
