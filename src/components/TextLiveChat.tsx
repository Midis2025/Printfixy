import Script from "next/script";

/**
 * Text (www.text.com) LiveChat widget: the official install snippet, unchanged.
 * Rendered once in the root layout, so it is initialized a single time and
 * persists across client-side navigation.
 */
const TEXT_SNIPPET = `
    window.__lc = window.__lc || {};
    window.__lc.organizationId = "298938fa-e735-42bb-9841-43f7d515fcaf";
    window.__lc.integration_name = "manual_onboarding";
    window.__lc.product_name = "text";
    ;(function(n,t,c){function i(n){return e._h?e._h.apply(null,n):e._q.push(n)}var e={_q:[],_h:null,_v:"2.0",on:function(){i(["on",c.call(arguments)])},once:function(){i(["once",c.call(arguments)])},off:function(){i(["off",c.call(arguments)])},get:function(){if(!e._h)throw new Error("[LiveChatWidget] You can't use getters before load.");return i(["get",c.call(arguments)])},call:function(){i(["call",c.call(arguments)])},init:function(){var n=t.createElement("script");n.async=!0,n.type="text/javascript",n.src="https://cdn.livechatinc.com/tracking.js",t.head.appendChild(n)}};!n.__lc.asyncInit&&e.init(),n.LiveChatWidget=n.LiveChatWidget||e}(window,document,[].slice))
`;

export default function TextLiveChat() {
  return (
    <>
      {/* Start of Text (www.text.com) code */}
      <Script id="text-livechat" strategy="afterInteractive">
        {TEXT_SNIPPET}
      </Script>
      <noscript>
        <a href="https://www.text.com/chat-with-ai-agent/298938fa-e735-42bb-9841-43f7d515fcaf/" rel="nofollow">
          Chat with AI Agent
        </a>
        , powered by{" "}
        <a href="https://www.text.com/" rel="noopener nofollow" target="_blank">
          Text
        </a>
      </noscript>
      {/* End of Text code */}
    </>
  );
}
