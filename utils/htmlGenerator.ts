/**
 * Generates a full HTML document string from a JSON object.
 * Replicates the logic from the original request but with cleaner formatting.
 */
export const generateHtmlFromJson = (data: Record<string, any>): string => {
  const css = `
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 20px; background: #f8fafc; color: #334155; }
    .json-card { background: white; padding: 24px; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); max-width: 800px; margin: 0 auto; }
    .section { margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid #e2e8f0; }
    .section:last-child { border-bottom: none; margin-bottom: 0; }
    .property { margin: 12px 0; padding: 12px; border-left: 4px solid #3b82f6; background: #f1f5f9; border-radius: 0 6px 6px 0; }
    .label { font-weight: 600; color: #475569; margin-right: 8px; }
    .boolean { color: #ef4444; font-weight: bold; }
    .url { color: #2563eb; text-decoration: none; border-bottom: 1px dotted #2563eb; transition: all 0.2s; }
    .url:hover { color: #1d4ed8; border-bottom-style: solid; }
    h4 { color: #0f172a; margin: 0 0 12px 0; font-size: 1.1rem; display: flex; align-items: center; gap: 8px; }
    ul { list-style-type: none; padding-left: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; }
    li { background: #e2e8f0; padding: 6px 12px; border-radius: 20px; font-size: 0.9rem; text-align: center; color: #475569; }
    .value { color: #334155; }
  `;

  let contentHtml = '<div class="json-card">\n';

  // Process imports specifically
  if (data.imports && Array.isArray(data.imports)) {
    contentHtml += `
      <div class="section imports-section">
        <h4>📦 Imports</h4>
        <ul>
          ${data.imports.map((item: string) => `<li>${item}</li>`).join('\n          ')}
        </ul>
      </div>
    `;
  }

  // Process other properties
  for (const [key, value] of Object.entries(data)) {
    if (key === 'imports') continue;

    let valueHtml = '';

    if (typeof value === 'boolean') {
      valueHtml = `<span class="boolean">${value}</span>`;
    } else if (typeof value === 'string' && value.startsWith('http')) {
      valueHtml = `<a href="${value}" target="_blank" class="url">${value}</a>`;
    } else if (typeof value === 'object' && value !== null) {
        valueHtml = `<pre style="margin:0; font-size:0.85em;">${JSON.stringify(value, null, 2)}</pre>`;
    } else {
      valueHtml = `<span class="value">${value}</span>`;
    }

    contentHtml += `
      <div class="property">
        <span class="label">${key}:</span>
        ${valueHtml}
      </div>
    `;
  }

  contentHtml += '</div>';

  return `<!DOCTYPE html>
<html lang="pt">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JSON Renderizado</title>
    <style>${css}</style>
</head>
<body>
    ${contentHtml}
</body>
</html>`;
};