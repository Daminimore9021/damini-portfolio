<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:template match="/">
    <html>
      <head>
        <title><xsl:value-of select="rss/channel/title"/></title>
        <style>
          body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            background-color: #0f0f1a;
            color: #ffffff;
            max-width: 800px;
            margin: 0 auto;
            padding: 40px 20px;
          }
          .header {
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            padding-bottom: 24px;
            margin-bottom: 32px;
          }
          h1 {
            background: linear-gradient(to right, #00f0ff, #a855f7);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            font-size: 32px;
            font-weight: 800;
            margin: 0 0 8px 0;
          }
          .subtitle {
            color: #9ca3af;
            font-size: 16px;
            margin: 0;
          }
          .info-box {
            background: rgba(0, 240, 255, 0.04);
            border: 1px solid rgba(0, 240, 255, 0.15);
            padding: 18px;
            border-radius: 12px;
            margin-bottom: 40px;
            font-size: 14px;
            line-height: 1.6;
            color: #9ca3af;
          }
          .info-box code {
            background: rgba(0, 0, 0, 0.4);
            color: #00f0ff;
            padding: 2px 6px;
            border-radius: 4px;
            font-family: monospace;
          }
          .item {
            margin-bottom: 32px;
            padding: 24px;
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.04);
            border-radius: 16px;
            transition: all 0.3s ease;
          }
          .item:hover {
            border-color: rgba(0, 240, 255, 0.2);
            background: rgba(255, 255, 255, 0.03);
          }
          .item h2 {
            margin: 0 0 8px 0;
            font-size: 20px;
            font-weight: 700;
          }
          .item h2 a {
            color: #ffffff;
            text-decoration: none;
            transition: color 0.2s ease;
          }
          .item h2 a:hover {
            color: #00f0ff;
          }
          .date {
            font-size: 12px;
            color: #a855f7;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin-bottom: 12px;
          }
          .desc {
            color: #9ca3af;
            font-size: 14px;
            line-height: 1.6;
            margin: 0;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1><xsl:value-of select="rss/channel/title"/></h1>
          <p class="subtitle"><xsl:value-of select="rss/channel/description"/></p>
        </div>
        <div class="info-box">
          <strong>📰 RSS Feed Reader Active:</strong> This page is an XML feed designed for RSS readers. Copy this URL (<code>https://damini-portfolio-main.vercel.app/rss.xml</code>) and paste it into feed readers like Feedly, NetNewsWire, or Inoreader to subscribe to new blog articles automatically!
        </div>
        <xsl:for-each select="rss/channel/item">
          <div class="item">
            <div class="date"><xsl:value-of select="pubDate"/></div>
            <h2>
              <a>
                <xsl:attribute name="href">
                  <xsl:value-of select="link"/>
                </xsl:attribute>
                <xsl:value-of select="title"/>
              </a>
            </h2>
            <p class="desc"><xsl:value-of select="description"/></p>
          </div>
        </xsl:for-each>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
