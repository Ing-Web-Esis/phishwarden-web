import type {
  ExecutiveSummaryResponse,
  DepartmentMetricItem,
  AttackVectorMetricItem,
  FeaturedUsersResponse,
  AnalyticsDateRangeFilter,
} from '@/types/analytics';

interface GeneratePdfReportOptions {
  companyName: string;
  dateRange: AnalyticsDateRangeFilter;
  summary: ExecutiveSummaryResponse | null;
  departments: DepartmentMetricItem[];
  vectors: AttackVectorMetricItem[];
  featured: FeaturedUsersResponse | null;
}

export function generateExecutivePdfReport(options: GeneratePdfReportOptions): void {
  const { companyName, dateRange, summary, departments, vectors, featured } = options;

  // Filtrar exclusivamente Phishing y Smishing
  const visibleVectors = (vectors || []).filter(
    (v) => v.metodoAtaque === 'phishing' || v.metodoAtaque === 'smishing',
  );

  const formattedDate = new Date().toLocaleDateString('es-PE', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const periodLabel =
    dateRange.desde && dateRange.hasta
      ? `Desde ${dateRange.desde} hasta ${dateRange.hasta}`
      : dateRange.desde
      ? `Desde ${dateRange.desde} en adelante`
      : dateRange.hasta
      ? `Hasta ${dateRange.hasta}`
      : 'Histórico consolidado completo';

  const riskBadgeColor = (level?: string) => {
    switch (level) {
      case 'bajo':
        return 'background:#F0FDF4; color:#166534; border:1px solid #BBF7D0;';
      case 'medio':
        return 'background:#FFFBEB; color:#92400E; border:1px solid #FDE68A;';
      case 'critico':
        return 'background:#FEF2F2; color:#991B1B; border:1px solid #FECACA;';
      default:
        return 'background:#F8FAFC; color:#475569; border:1px solid #CBD5E1;';
    }
  };

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Reporte Ejecutivo - ${companyName}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #1e293b;
      background: #f1f5f9;
      padding: 24px;
      line-height: 1.45;
      font-size: 13px;
    }
    .no-print-bar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: #1e293b;
      color: #fff;
      padding: 12px 24px;
      margin: -24px -24px 24px -24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 2px 6px rgba(0,0,0,0.12);
    }
    .btn {
      cursor: pointer;
      font-weight: 600;
      font-size: 13px;
      padding: 8px 18px;
      border-radius: 6px;
      border: none;
      transition: all 0.2s;
    }
    .btn-primary { background: #ffffff; color: #1e293b; }
    .btn-primary:hover { background: #e2e8f0; }
    .btn-secondary { background: rgba(255,255,255,0.15); color: #fff; margin-left: 8px; }
    .btn-secondary:hover { background: rgba(255,255,255,0.25); }

    .sheet {
      max-width: 960px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 36px 38px;
      box-shadow: 0 1px 4px rgba(15,23,42,0.06);
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #1e293b;
      padding-bottom: 18px;
      margin-bottom: 24px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .brand-icon {
      width: 38px;
      height: 38px;
      background: #1e293b;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      font-weight: 800;
      font-size: 16px;
      letter-spacing: 0.5px;
    }
    .brand-title {
      font-size: 21px;
      font-weight: 800;
      color: #0f172a;
      letter-spacing: -0.4px;
    }
    .report-meta {
      text-align: right;
      font-size: 11px;
      color: #475569;
    }
    .report-meta strong {
      font-size: 13px;
      color: #0f172a;
      display: block;
      margin-bottom: 2px;
    }
    .confidential-tag {
      display: inline-block;
      margin-top: 6px;
      background: #f8fafc;
      color: #334155;
      border: 1px solid #cbd5e1;
      font-weight: 700;
      font-size: 9.5px;
      padding: 2px 8px;
      border-radius: 3px;
      letter-spacing: 0.6px;
    }
    .section-title {
      font-size: 13.5px;
      font-weight: 700;
      color: #0f172a;
      margin: 24px 0 12px 0;
      padding: 0 0 5px 10px;
      border-left: 3px solid #1e293b;
      border-bottom: 1px solid #e2e8f0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      margin-bottom: 20px;
    }
    .kpi-card {
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 14px;
    }
    .kpi-label {
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      color: #475569;
      margin-bottom: 6px;
      letter-spacing: 0.4px;
    }
    .kpi-value {
      font-size: 23px;
      font-weight: 800;
      color: #0f172a;
      line-height: 1.1;
    }
    .kpi-sub {
      font-size: 10.5px;
      color: #64748b;
      margin-top: 6px;
    }
    .badge {
      display: inline-block;
      font-size: 9.5px;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 3px;
      text-transform: uppercase;
      letter-spacing: 0.3px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 11px;
      margin-bottom: 16px;
    }
    th {
      background: #1e293b;
      color: #ffffff;
      font-weight: 700;
      text-align: left;
      padding: 8px 9px;
      font-size: 9.5px;
      text-transform: uppercase;
      letter-spacing: 0.35px;
    }
    td {
      padding: 7px 9px;
      border-bottom: 1px solid #e2e8f0;
      color: #1e293b;
    }
    tr:nth-child(even) td { background: #f8fafc; }
    .dept-table th {
      padding: 7px 6px;
      font-size: 9px;
      letter-spacing: 0.2px;
    }
    .dept-table td {
      padding: 6px 6px;
      font-size: 10.5px;
    }
    .text-center { text-align: center; }
    .text-right { text-align: right; }
    .font-semibold { font-weight: 600; }
    .font-bold { font-weight: 700; }
    .two-col-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
    .sub-heading {
      font-weight: 700;
      color: #1e293b;
      margin-bottom: 8px;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.35px;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .dot-risk {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #991b1b;
      display: inline-block;
    }
    .dot-safe {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #166534;
      display: inline-block;
    }
    .signatures {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #cbd5e1;
      display: flex;
      justify-content: space-around;
      page-break-inside: avoid;
    }
    .signature-box {
      text-align: center;
      width: 220px;
    }
    .signature-line {
      border-top: 1px solid #334155;
      margin-bottom: 6px;
    }
    .footer {
      margin-top: 28px;
      text-align: center;
      font-size: 10px;
      color: #64748b;
      border-top: 1px solid #e2e8f0;
      padding-top: 12px;
    }

    @media print {
      body { background: #fff; padding: 0; font-size: 11px; }
      .no-print-bar { display: none !important; }
      .sheet {
        border: none;
        box-shadow: none;
        padding: 0;
        max-width: 100%;
      }
      .page-break { page-break-before: always; }
      * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    }
  </style>
</head>
<body>
  <div class="no-print-bar">
    <div>
      <strong>Vista previa del Reporte Ejecutivo PDF</strong> — ${companyName}
    </div>
    <div>
      <button class="btn btn-primary" onclick="window.print()">Guardar como PDF / Imprimir</button>
      <button class="btn btn-secondary" onclick="window.close()">Cerrar</button>
    </div>
  </div>

  <div class="sheet">
    <!-- Encabezado Principal -->
    <div class="header">
      <div class="brand">
        <div class="brand-icon">PW</div>
        <div>
          <div class="brand-title">PhishWarden</div>
          <p style="font-size: 11px; color: #475569; font-weight: 500;">
            Plataforma de Simulación de Ciberseguridad y Riesgo Humano
          </p>
        </div>
      </div>
      <div class="report-meta">
        <strong>${companyName}</strong>
        <span>Periodo: ${periodLabel}</span><br>
        <span>Generado el: ${formattedDate}</span><br>
        <span class="confidential-tag">CONFIDENCIAL — INFORME DE DIRECCIÓN</span>
      </div>
    </div>

    <!-- 1. Postura Global y KPIs Clave -->
    <div class="section-title">1. Postura de Riesgo y Resumen Ejecutivo</div>
    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">Score de Riesgo Global</div>
        <div class="kpi-value">${summary?.posturaRiesgo.scoreRiesgoPromedio ?? 0} <span style="font-size: 13px; font-weight: 500; color: #64748b;">/ 100</span></div>
        <div class="kpi-sub">
          <span class="badge" style="${riskBadgeColor(summary?.posturaRiesgo.nivelRiesgoGlobal)}">
            ${summary?.posturaRiesgo.nivelRiesgoGlobal ?? 'N/A'}
          </span>
        </div>
      </div>

      <div class="kpi-card">
        <div class="kpi-label">Adopción Móvil</div>
        <div class="kpi-value">${summary?.adopcionMovil.tasaAdopcion ?? 0}%</div>
        <div class="kpi-sub">
          ${summary?.adopcionMovil.colaboradoresVinculados ?? 0} de ${summary?.adopcionMovil.totalColaboradores ?? 0} vinculados
        </div>
      </div>

      <div class="kpi-card">
        <div class="kpi-label">Tasa de Clic en Enlaces</div>
        <div class="kpi-value">${summary?.metricasSimulaciones.tasaClic ?? 0}%</div>
        <div class="kpi-sub">
          Compromiso: ${summary?.metricasSimulaciones.tasaCompromisoCredenciales ?? 0}%
        </div>
      </div>

      <div class="kpi-card">
        <div class="kpi-label">Capacitación y Éxito</div>
        <div class="kpi-value">${summary?.metricasCapacitacion.tasaAprobacion ?? 0}%</div>
        <div class="kpi-sub">
          ${summary?.metricasCapacitacion.totalLeccionesCompletadas ?? 0} lecciones aprobadas
        </div>
      </div>
    </div>

    <!-- 2. Vectores de Ataque Principales (Phishing y Smishing únicamente) -->
    <div class="section-title">2. Vulnerabilidad por Vector de Ataque (Phishing y Smishing)</div>
    <table>
      <thead>
        <tr>
          <th>Canal de Simulación</th>
          <th class="text-center">Envíos Totales</th>
          <th class="text-center">Clics Registrados</th>
          <th class="text-center">Credenciales Comprometidas</th>
          <th class="text-center">Tasa de Clic</th>
          <th class="text-center">Tasa de Compromiso</th>
        </tr>
      </thead>
      <tbody>
        ${
          visibleVectors.length > 0
            ? visibleVectors
                .map(
                  (v) => `
          <tr>
            <td><strong>${v.metodoAtaque === 'phishing' ? 'Correo Electrónico (Phishing)' : 'Mensajería SMS (Smishing)'}</strong></td>
            <td class="text-center">${v.totalEnvios}</td>
            <td class="text-center font-semibold">${v.totalClics}</td>
            <td class="text-center font-semibold">${v.totalEnviosCredenciales}</td>
            <td class="text-center font-bold">${v.tasaClic}%</td>
            <td class="text-center font-bold">${v.tasaCompromiso}%</td>
          </tr>`,
                )
                .join('')
            : '<tr><td colspan="6" class="text-center" style="color:#64748b;">Sin datos en el periodo.</td></tr>'
        }
      </tbody>
    </table>

    <!-- 3. Desglose Departamental -->
    <div class="section-title">3. Comparativa de Riesgo por Departamento</div>
    <table class="dept-table">
      <thead>
        <tr>
          <th>Área / Departamento</th>
          <th class="text-center">Colab.</th>
          <th class="text-center">Score</th>
          <th class="text-center">Nivel</th>
          <th class="text-center">Simulac.</th>
          <th class="text-center">Clics</th>
          <th class="text-center">Credenc.</th>
          <th class="text-center">Vulnerab.</th>
          <th class="text-center">Reportes</th>
          <th class="text-center">Capacit.</th>
        </tr>
      </thead>
      <tbody>
        ${
          departments.length > 0
            ? departments
                .map(
                  (d) => `
          <tr>
            <td><strong>${d.departamento || 'Sin departamento'}</strong></td>
            <td class="text-center">${d.totalColaboradores}</td>
            <td class="text-center font-bold">${d.scoreRiesgoPromedio}</td>
            <td class="text-center">
              <span class="badge" style="${riskBadgeColor(d.nivelRiesgo)}">${d.nivelRiesgo}</span>
            </td>
            <td class="text-center">${d.simulacionesRecibidas}</td>
            <td class="text-center">${d.clicsEnSimulacion}</td>
            <td class="text-center">${d.credencialesComprometidas}</td>
            <td class="text-center font-bold">${d.tasaVulnerabilidad}%</td>
            <td class="text-center">${d.reportesRealizados}</td>
            <td class="text-center">${d.leccionesCompletadas}</td>
          </tr>`,
                )
                .join('')
            : '<tr><td colspan="10" class="text-center" style="color:#64748b;">Sin departamentos evaluados.</td></tr>'
        }
      </tbody>
    </table>

    <!-- 4. Colaboradores Destacados -->
    <div class="section-title">4. Cuadro de Colaboradores Clave (Top 5)</div>
    <div class="two-col-grid">
      <div>
        <div class="sub-heading">
          <span class="dot-risk"></span>
          <span>Intervención Prioritaria (Mayor Riesgo)</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>Colaborador</th>
              <th class="text-center">Área</th>
              <th class="text-center">Fallos</th>
              <th class="text-center">Score</th>
            </tr>
          </thead>
          <tbody>
            ${
              featured?.mayorRiesgo && featured.mayorRiesgo.length > 0
                ? featured.mayorRiesgo
                    .map(
                      (u) => `
              <tr>
                <td><strong>${u.nombre}</strong><br><span style="color:#64748b; font-size:9px;">${u.correo}</span></td>
                <td class="text-center">${u.departamento}</td>
                <td class="text-center font-bold">${u.simulacionesFallidas}</td>
                <td class="text-center font-bold">${u.scoreRiesgo}</td>
              </tr>`,
                    )
                    .join('')
                : '<tr><td colspan="4" class="text-center" style="color:#64748b;">Sin incidentes críticos.</td></tr>'
            }
          </tbody>
        </table>
      </div>

      <div>
        <div class="sub-heading">
          <span class="dot-safe"></span>
          <span>Líderes de Seguridad (Mejores Defensores)</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>Colaborador</th>
              <th class="text-center">Puntos</th>
              <th class="text-center">Reportes</th>
              <th class="text-center">Racha</th>
            </tr>
          </thead>
          <tbody>
            ${
              featured?.mejoresDefensores && featured.mejoresDefensores.length > 0
                ? featured.mejoresDefensores
                    .map(
                      (u) => `
              <tr>
                <td><strong>${u.nombre}</strong><br><span style="color:#64748b; font-size:9px;">${u.correo}</span></td>
                <td class="text-center font-bold">${u.puntosCapacitacion}</td>
                <td class="text-center font-bold">${u.reportesRealizados}</td>
                <td class="text-center font-bold">${u.rachaDiasSeguros}d</td>
              </tr>`,
                    )
                    .join('')
                : '<tr><td colspan="4" class="text-center" style="color:#64748b;">Sin datos de líderes.</td></tr>'
            }
          </tbody>
        </table>
      </div>
    </div>

    <!-- 5. Firmas y Validaciones -->
    <div class="signatures">
      <div class="signature-box">
        <div class="signature-line"></div>
        <strong style="color: #0f172a;">Dirección de Ciberseguridad</strong>
        <p style="font-size: 10px; color: #64748b;">Responsable de Seguridad de la Información</p>
      </div>
      <div class="signature-box">
        <div class="signature-line"></div>
        <strong style="color: #0f172a;">Auditoría Interna / TI</strong>
        <p style="font-size: 10px; color: #64748b;">Revisión y Cumplimiento Normativo</p>
      </div>
    </div>

    <div class="footer">
      Documento generado automáticamente por PhishWarden Platform • Cumplimiento Zero-Credential & ISO 27001 • Todos los derechos reservados.
    </div>
  </div>

  <script>
    window.onload = function() {
      // Dispara automáticamente el cuadro de impresión para Guardar como PDF
      setTimeout(function() {
        window.print();
      }, 400);
    };
  </script>
</body>
</html>`;

  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
  } else {
    alert('Por favor permite abrir ventanas emergentes para generar el reporte en PDF.');
  }
}
