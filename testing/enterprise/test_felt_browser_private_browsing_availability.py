#!/usr/bin/env python3
# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at https://mozilla.org/MPL/2.0/.

import os
import sys

sys.path.append(os.path.dirname(__file__))

from felt_browser_starts import FeltStartsBrowser


class BrowserPrivateBrowsingAvailability(FeltStartsBrowser):
    def run_private_browsing_availability(self, policy_value, expect_autostart):
        self.policy_private_browsing_availability.value = policy_value
        self.run_felt_base()
        self.run_felt_browser_started()

        autostart = self.get_pref_child("browser.privatebrowsing.autostart", "Bool")
        assert autostart == expect_autostart, (
            f"Expected autostart {expect_autostart} with policy {policy_value}, got {autostart}"
        )

    def test_private_browsing_available(self):
        self.run_private_browsing_availability(0, False)

    def test_private_browsing_disabled(self):
        self.run_private_browsing_availability(1, False)

    def test_private_browsing_forced(self):
        self.run_private_browsing_availability(2, True)
