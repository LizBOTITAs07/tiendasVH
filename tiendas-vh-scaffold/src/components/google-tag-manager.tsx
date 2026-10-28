import Script from "next/script";

export function GoogleTagManager({ containerId }: { containerId: string }) {
  return (
    <>
      <Script
        id="google-tag-manager-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html:
            "window.dataLayer = window.dataLayer || []; window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});",
        }}
      />
      <Script
        id="google-tag-manager"
        src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(containerId)}`}
        strategy="afterInteractive"
      />
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(containerId)}`}
          height="0"
          width="0"
          title="Google Tag Manager"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
    </>
  );
}
