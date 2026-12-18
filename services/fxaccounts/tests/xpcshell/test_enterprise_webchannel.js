/* Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/publicdomain/zero/1.0/ */

"use strict";

const { EnsureFxAccountsWebChannel } = ChromeUtils.importESModule(
  "resource://gre/modules/FxAccountsWebChannel.sys.mjs"
);
const { WebChannelBroker } = ChromeUtils.importESModule(
  "resource://gre/modules/WebChannel.sys.mjs"
);
const { WEBCHANNEL_ID } = ChromeUtils.importESModule(
  "resource://gre/modules/FxAccountsCommon.sys.mjs"
);

add_setup(function setup() {
  // The profile service requires the directory service to have been initialized.
  Cc["@mozilla.org/xre/directory-provider;1"].getService(Ci.nsIXREDirProvider);
});

add_task(function test_fxa_webchannel_not_registered() {
  Services.prefs.setStringPref(
    "identity.fxaccounts.remote.root",
    "https://example.com/"
  );

  EnsureFxAccountsWebChannel();

  Assert.ok(
    ![...WebChannelBroker._channelMap.keys()].some(
      channel => channel.id == WEBCHANNEL_ID
    ),
    "The FxA WebChannel is not listening in enterprise builds"
  );
});
