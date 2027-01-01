<script setup lang="ts">
import { site } from '~/data/site'

// The privacy policy of the RigOne for Chrome extension, linked from its Chrome Web Store listing.
// It is written in English only, like the documentation; every language prefix shows the same text.

const title = 'RigOne for Chrome Privacy Policy'
const updated = { iso: '2026-12-31', label: 'December 31, 2026' }
const to = useLocalLink()

usePageSeo({
  path: '/extension-privacy',
  meta: () => ({
    title: `${title} — ${site.name}`,
    description: 'How the RigOne for Chrome extension uses data from the tabs you share, where it keeps it, and how to stop sharing or revoke its access in Chrome.',
    breadcrumb: title,
  }),
})
</script>

<template>
  <main id="main" class="policy">
    <article class="wrap policy__article" lang="en" aria-labelledby="policy-title">
      <span class="eyebrow eyebrow--accent">chrome extension</span>
      <h1 id="policy-title">
        {{ title }}
      </h1>
      <p class="meta">
        <UIcon name="i-lucide-calendar" class="size-3.5 shrink-0" />
        Last updated <time :datetime="updated.iso">{{ updated.label }}</time>
      </p>

      <div class="md policy__body">
        <p class="policy__lead">
          RigOne for Chrome connects the RigOne app on your Mac to Chrome tabs you choose to share.
          This policy describes what data the extension uses for that purpose, where it goes, where it
          is kept, and how you can stop sharing and revoke the extension’s access.
        </p>
        <p>
          This page covers only the Chrome extension. For the RigOne app and connected Google
          services, see the <NuxtLink :to="to('/privacy')">RigOne Privacy Policy</NuxtLink>.
        </p>

        <h2 id="data">
          Data used to operate a shared tab
        </h2>
        <p>
          Normally, the extension operates only tabs you share or attach to a OneBrain message; if you
          turn on no-confirmations mode, it can also automatically share your active tab or open and
          share a new tab when an agent asks. It uses the identity and address of shared tabs to
          pair them with the right RigOne conversation. At an agent’s request, it can:
        </p>
        <ul>
          <li>read the title, address and text of the current page;</li>
          <li>take a screenshot of the visible part of the page;</li>
          <li>
            read recent console messages and network summaries from a shared tab. Network summaries
            can include the request type, origin, path, status and timing. They do not include request
            headers, cookies, query strings or response bodies.
          </li>
        </ul>
        <p>
          Content can include personal information if it appears on the page you share.
        </p>
        <p>
          When you offer a tab group or work profile, the side panel can use the titles and addresses
          of the tabs it would include, so you can review them before you start sharing. This list is
          used within the extension to let you choose what to share.
        </p>
        <p>
          The extension can also perform navigation, clicks, form changes, file uploads and, when you
          turn on no-confirmations mode, same-site downloads requested by the agent. Publishing actions
          normally require approval in the side panel so you can approve or decline the specific
          action; if you turn on no-confirmations mode (off by default), publishing actions are
          approved automatically without asking.
        </p>
        <p>
          If you turn on page watching for a tab, the extension reads the page’s text once a minute
          to check for changes, stores the page address and a SHA-256 digest of that text in session
          storage, and shows a Chrome notification when it changes. Watching stops when you turn it
          off, navigate away, close the tab or disconnect.
        </p>
        <p>
          If you record steps on a page, the extension listens for clicks and changes on controls
          (skipping password, hidden, payment-card and one-time-code fields) and records only the
          event type, control tag and label—never the values you type. Up to 80 steps are kept in
          the page until you stop recording, the document changes or 10 minutes pass, and are placed
          into your message draft for you to review before sending.
        </p>
        <p>
          When you write to OneBrain in the side panel and leave the page button on, the extension
          sends the title and address of that page and the text you selected on it to the RigOne app
          on your Mac, together with your message. The agent that does the task may then work in that
          tab. The page button turns this off.
        </p>
        <p>
          You can add images to a OneBrain message or a private agent conversation by choosing a
          file, pasting it or dragging it into the panel. You can also add a screenshot of the current
          tab. The extension reads the images you add and may reduce their size before sending them
          with your message to RigOne on your Mac.
        </p>
        <p>
          The side panel shows OneBrain conversations, tasks, results and questions from the RigOne
          app on your Mac. It also keeps the message draft and images you add in the panel’s memory
          while the panel is open, and temporarily keeps images loaded for conversation history. The
          project you chose last is kept in local extension storage.
        </p>

        <h2 id="transfer">
          How data is transferred
        </h2>
        <p>
          The extension sends commands, messages and their images, and results between Chrome and the
          RigOne app on the same Mac through Chrome Native Messaging. The extension itself does not
          send this data to MonoOne or to another server.
        </p>
        <p>
          When RigOne delivers a message to the agent app or model you configured, it may pass the
          message and images to that app or provider. If you configured a model gateway, that service
          may also handle them. RigOne may also include content from a shared tab in a conversation
          with the agent or model provider. Their privacy terms govern how they handle the data.
        </p>

        <h2 id="storage">
          Where data is stored
        </h2>
        <ul>
          <li>
            <strong>Local extension storage:</strong> a random identifier for the Chrome profile (so
            RigOne can tell your profiles apart), your saved site access choices and panel
            preferences, and the project you chose last in OneBrain.
          </li>
          <li>
            <strong>Session storage:</strong> information used to manage and resume sharing (such as a
            tab’s title and address, its agent, recent activity and approval decisions), the address
            and SHA-256 text digest for watched tabs, and the target and prompt of any hourly
            recurring task you schedule (until cancelled or the browser closes). Chrome clears session
            storage when the browser closes.
          </li>
          <li>
            <strong>Panel memory:</strong> Image drafts and their previews stay in the panel while it
            is open. Removing an image or successfully sending its draft removes it from the draft.
            Images fetched for conversation history are cached in panel memory; unused images are
            removed when the cache exceeds its limits. Images still in view are kept while displayed.
            Closing the panel clears this panel memory.
          </li>
          <li>
            <strong>Outside the extension:</strong> the RigOne app and the configured agent can keep
            their own conversation records on your Mac or with the provider. RigOne temporarily holds
            image parts in memory while receiving them. If a message waits to be delivered, RigOne may
            keep its images in private files on your Mac and tries to remove those waiting copies when
            the message is delivered or removed. RigOne may also save images in the project’s
            <code>.rig-one/conversations/images</code> folder for conversation history. RigOne does
            not delete these history files automatically. The configured agent app or provider may
            keep its own copies under its own terms.
          </li>
        </ul>

        <h2 id="limited-use">
          Chrome Web Store User Data Policy
        </h2>
        <p>
          The use of information received through RigOne for Chrome adheres to the
          <a href="https://developer.chrome.com/docs/webstore/program-policies/policies" target="_blank" rel="noopener">Chrome Web Store User Data Policy</a>,
          including the
          <a href="https://developer.chrome.com/docs/webstore/program-policies/limited-use" target="_blank" rel="noopener">Limited Use</a>
          requirements. Data from shared tabs is used only to provide the extension’s single purpose:
          letting the agent you choose in RigOne work in the tabs you share. It is not sold, not used
          for advertising, not used to determine creditworthiness or for lending, and not transferred
          except to the RigOne app, the agent and model providers you configure, services you connect
          to RigOne for the agent to use, and the people you choose to share with: when you work in an
          organization, its members and computers through MonoOne servers,
          and when you publish a result as a link, anyone who has the link. Conversations, tasks and
          results you share with an organization can be based on a shared tab and are kept on the
          MonoOne server. Unless the organization turns on encryption, the server can read them. The
          server can also read a result you publish as a link. The
          <NuxtLink :to="to('/privacy')">RigOne Privacy Policy</NuxtLink> explains what is end-to-end
          encrypted and what the server can read.
        </p>

        <h2 id="choices">
          Your choices
        </h2>
        <p>
          You can share one tab, a tab group or a work profile. Sharing a group or work profile uses
          Chrome’s optional permission to access websites in that profile, which Chrome asks you to
          grant first. Optional permissions to list open tab titles and addresses or to allow
          same-site downloads in no-confirmations mode are also off by default and requested only when
          you turn those features on.
        </p>
        <p>
          You can stop sharing from RigOne or take over a tab from the side panel. If an action was
          already sent when it was interrupted, its outcome can be uncertain, so check the page before
          you continue.
        </p>
        <p>
          Stopping sharing ends the shared session. The optional all-sites permission, however, belongs
          to your Chrome profile and can stay granted after you stop sharing. The extension may try to
          release it when broad sharing ends, but it does not do so in every case, so do not rely on it.
          To make sure the permission is removed, revoke it yourself:
        </p>
        <ol>
          <li>Open <code>chrome://extensions</code> and choose <strong>Details</strong> under RigOne for Chrome.</li>
          <li>Under <strong>Site access</strong>, choose <strong>On click</strong> or remove the sites listed there.</li>
        </ol>
        <p>
          You can also uninstall the extension, which removes its local and session storage.
        </p>

        <h2 id="contact">
          Contact
        </h2>
        <p>
          For questions about how the extension handles data, use the
          <a :href="site.links.issues" target="_blank" rel="noopener">RigOne support channel</a>
          on GitHub. Issues there are public: do not post private page content or credentials.
        </p>
      </div>
    </article>
  </main>
</template>

<style lang="scss" scoped>
.policy {
  padding: 56px 0 96px;

  @media (max-width: 640px) {
    padding: 32px 0 72px;
  }
}

.policy__article {
  max-width: calc(760px + 48px);
}

h1 {
  margin: 12px 0 0;
  font-size: clamp(30px, 4vw, 40px);
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin: 10px 0 0;
  color: var(--text-muted);
  font-size: 14px;
}

.policy__body {
  margin-top: 28px;

  h2 {
    margin: 40px 0 12px;
    font-size: 22px;
  }
}

.policy__lead {
  color: var(--text-primary);
  font-size: 17px;
}
</style>
