<script setup lang="ts">
defineProps<{ id?: string }>()
</script>

<template>
  <div v-if="id" class="bg-blue-dark rounded-2xl p-4 md:p-5 border border-blue-dark/20 shadow-inner">
    <div class="flex items-center justify-between gap-2 mb-3">
      <span class="text-[10px] font-outfit font-bold uppercase tracking-widest text-green-vibrant flex items-center gap-1.5">
        <span class="w-1.5 h-1.5 rounded-full bg-green-vibrant inline-block" />
        Arquitetura (diagrama anonimizado)
      </span>
      <span class="text-[10px] font-mono text-white/40 uppercase">{{ id }}</span>
    </div>

    <!-- 1. SIG: Multi-Tenant vs Instância Dedicada -->
    <svg v-if="id === 'sig'" viewBox="0 0 720 220" class="w-full h-auto" role="img" aria-label="Diagrama de arquitetura Multi-Tenant vs Instância Dedicada do SIG">
      <defs>
        <marker id="arrow-sig" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#7ED957" />
        </marker>
      </defs>

      <!-- Frontend React -->
      <rect x="16" y="72" width="140" height="76" rx="12" fill="#183A63" stroke="#60A5FA" stroke-width="1.5" />
      <text x="86" y="102" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="700" font-family="Inter, sans-serif">Web App React</text>
      <text x="86" y="122" text-anchor="middle" fill="#CBD5E1" font-size="10.5" font-family="Inter, sans-serif">Contratos · Orçamento</text>
      <text x="86" y="136" text-anchor="middle" fill="#CBD5E1" font-size="10.5" font-family="Inter, sans-serif">Aditivos · Qualidade</text>

      <!-- Router -->
      <rect x="196" y="78" width="128" height="64" rx="12" fill="#1E293B" stroke="#7ED957" stroke-width="1.5" />
      <text x="260" y="105" text-anchor="middle" fill="#7ED957" font-size="12" font-weight="700" font-family="Inter, sans-serif">Tenant Router</text>
      <text x="260" y="124" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Inter, sans-serif">Subdomínio / Contexto</text>

      <!-- Path 1: Multi-tenant -->
      <rect x="368" y="16" width="160" height="80" rx="12" fill="#16324F" stroke="#7ED957" stroke-width="1.5" />
      <text x="448" y="40" text-anchor="middle" fill="#7ED957" font-size="11.5" font-weight="700" font-family="Inter, sans-serif">Cluster Multi-Tenant</text>
      <text x="448" y="59" text-anchor="middle" fill="#FFFFFF" font-size="11" font-family="Inter, sans-serif">API Go (mesma base)</text>
      <text x="448" y="77" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Inter, sans-serif">Isolamento por tenant_id</text>

      <rect x="562" y="24" width="142" height="64" rx="12" fill="#0F2942" stroke="#60A5FA" stroke-width="1.5" />
      <text x="633" y="51" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700" font-family="Inter, sans-serif">PostgreSQL</text>
      <text x="633" y="69" text-anchor="middle" fill="#93C5FD" font-size="10" font-family="Inter, sans-serif">Schema Multi-Tenant</text>

      <!-- Path 2: Instância Dedicada -->
      <rect x="368" y="122" width="160" height="80" rx="12" fill="#1E293B" stroke="#F59E0B" stroke-width="1.5" />
      <text x="448" y="146" text-anchor="middle" fill="#FBBF24" font-size="11.5" font-weight="700" font-family="Inter, sans-serif">Instância Dedicada</text>
      <text x="448" y="165" text-anchor="middle" fill="#FFFFFF" font-size="11" font-family="Inter, sans-serif">API Go Isolada</text>
      <text x="448" y="183" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Inter, sans-serif">Compliance / Cliente B2B</text>

      <rect x="562" y="130" width="142" height="64" rx="12" fill="#0F2942" stroke="#F59E0B" stroke-width="1.5" />
      <text x="633" y="157" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700" font-family="Inter, sans-serif">PostgreSQL</text>
      <text x="633" y="175" text-anchor="middle" fill="#FDE68A" font-size="10" font-family="Inter, sans-serif">Banco Dedicado</text>

      <!-- Arrows -->
      <line x1="156" y1="110" x2="192" y2="110" stroke="#7ED957" stroke-width="1.8" marker-end="url(#arrow-sig)" />
      <path d="M 324 98 C 344 98 344 56 364 56" fill="none" stroke="#7ED957" stroke-width="1.8" marker-end="url(#arrow-sig)" />
      <path d="M 324 122 C 344 122 344 162 364 162" fill="none" stroke="#F59E0B" stroke-width="1.8" marker-end="url(#arrow-sig)" />
      <line x1="528" y1="56" x2="558" y2="56" stroke="#7ED957" stroke-width="1.8" marker-end="url(#arrow-sig)" />
      <line x1="528" y1="162" x2="558" y2="162" stroke="#F59E0B" stroke-width="1.8" marker-end="url(#arrow-sig)" />
    </svg>

    <!-- 2. Intranet + Holerites + IA Híbrida -->
    <svg v-else-if="id === 'intranet'" viewBox="0 0 720 220" class="w-full h-auto" role="img" aria-label="Diagrama da Intranet Modular, Automação de Holerites e Roteamento Híbrido de IA">
      <defs>
        <marker id="arrow-intra" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#7ED957" />
        </marker>
      </defs>

      <!-- Intranet Core -->
      <rect x="16" y="64" width="154" height="92" rx="12" fill="#183A63" stroke="#60A5FA" stroke-width="1.5" />
      <text x="93" y="92" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="700" font-family="Inter, sans-serif">Intranet Modular</text>
      <text x="93" y="111" text-anchor="middle" fill="#CBD5E1" font-size="10.5" font-family="Inter, sans-serif">Go (Gin) · Vue 3</text>
      <text x="93" y="128" text-anchor="middle" fill="#93C5FD" font-size="10" font-family="Inter, sans-serif">Casbin RBAC · Redis</text>
      <text x="93" y="144" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Inter, sans-serif">DP/RH · Comercial · Fin.</text>

      <!-- Top flow: Holerites -->
      <rect x="218" y="16" width="212" height="74" rx="12" fill="#16324F" stroke="#7ED957" stroke-width="1.5" />
      <text x="324" y="40" text-anchor="middle" fill="#7ED957" font-size="11.5" font-weight="700" font-family="Inter, sans-serif">Worker Holerites (Go)</text>
      <text x="324" y="58" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-family="Inter, sans-serif">Validação cruzada + Rate Limit</text>
      <text x="324" y="75" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Inter, sans-serif">2 dias → ~30 s / lote de 100</text>

      <rect x="478" y="21" width="226" height="64" rx="12" fill="#0F2942" stroke="#60A5FA" stroke-width="1.5" />
      <text x="591" y="48" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700" font-family="Inter, sans-serif">Microsoft Graph API</text>
      <text x="591" y="66" text-anchor="middle" fill="#93C5FD" font-size="10" font-family="Inter, sans-serif">Envio seguro sem throttling</text>

      <!-- Bottom flow: RAG Híbrido -->
      <rect x="218" y="122" width="184" height="78" rx="12" fill="#1E293B" stroke="#A78BFA" stroke-width="1.5" />
      <text x="310" y="147" text-anchor="middle" fill="#C4B5FD" font-size="11.5" font-weight="700" font-family="Inter, sans-serif">Roteador RAG Híbrido</text>
      <text x="310" y="165" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-family="Inter, sans-serif">Classifica sensibilidade</text>
      <text x="310" y="182" text-anchor="middle" fill="#94A3B8" font-size="10" font-family="Inter, sans-serif">Privacidade vs. Latência</text>

      <rect x="446" y="114" width="258" height="40" rx="10" fill="#16324F" stroke="#7ED957" stroke-width="1.3" />
      <text x="575" y="138" text-anchor="middle" fill="#FFFFFF" font-size="11" font-family="Inter, sans-serif">Dados sensíveis → Ollama (Mistral local)</text>

      <rect x="446" y="164" width="258" height="40" rx="10" fill="#0F2942" stroke="#60A5FA" stroke-width="1.3" />
      <text x="575" y="188" text-anchor="middle" fill="#FFFFFF" font-size="11" font-family="Inter, sans-serif">Consultas gerais → Gemini API (nuvem)</text>

      <!-- Arrows -->
      <path d="M 170 92 C 194 92 194 53 214 53" fill="none" stroke="#7ED957" stroke-width="1.8" marker-end="url(#arrow-intra)" />
      <line x1="430" y1="53" x2="474" y2="53" stroke="#7ED957" stroke-width="1.8" marker-end="url(#arrow-intra)" />
      <path d="M 170 128 C 194 128 194 161 214 161" fill="none" stroke="#A78BFA" stroke-width="1.8" marker-end="url(#arrow-intra)" />
      <path d="M 402 150 C 422 150 422 134 442 134" fill="none" stroke="#7ED957" stroke-width="1.5" marker-end="url(#arrow-intra)" />
      <path d="M 402 172 C 422 172 422 184 442 184" fill="none" stroke="#60A5FA" stroke-width="1.5" marker-end="url(#arrow-intra)" />
    </svg>

    <!-- 3. FieldOps: Máquina de Estados SLA + Despacho Haversine -->
    <svg v-else-if="id === 'fieldops'" viewBox="0 0 720 195" class="w-full h-auto" role="img" aria-label="Diagrama da Máquina de Estados SLA e Despacho Haversine do FieldOps">
      <defs>
        <marker id="arrow-fo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#7ED957" />
        </marker>
      </defs>

      <!-- Top row: State Machine -->
      <rect x="14" y="20" width="112" height="50" rx="10" fill="#183A63" stroke="#60A5FA" stroke-width="1.5" />
      <text x="70" y="49" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="700" font-family="Inter, sans-serif">ABERTA</text>

      <rect x="156" y="20" width="120" height="50" rx="10" fill="#183A63" stroke="#60A5FA" stroke-width="1.5" />
      <text x="216" y="49" text-anchor="middle" fill="#FFFFFF" font-size="11.5" font-weight="700" font-family="Inter, sans-serif">ATRIBUÍDA</text>

      <rect x="306" y="20" width="132" height="50" rx="10" fill="#16324F" stroke="#7ED957" stroke-width="1.5" />
      <text x="372" y="49" text-anchor="middle" fill="#7ED957" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">DESLOCAMENTO</text>

      <rect x="468" y="20" width="112" height="50" rx="10" fill="#16324F" stroke="#7ED957" stroke-width="1.5" />
      <text x="524" y="49" text-anchor="middle" fill="#7ED957" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">ATENDIMENTO</text>

      <rect x="610" y="20" width="96" height="50" rx="10" fill="#14532D" stroke="#7ED957" stroke-width="1.5" />
      <text x="658" y="49" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700" font-family="Inter, sans-serif">CONCLUÍDA</text>

      <line x1="126" y1="45" x2="152" y2="45" stroke="#7ED957" stroke-width="1.6" marker-end="url(#arrow-fo)" />
      <line x1="276" y1="45" x2="302" y2="45" stroke="#7ED957" stroke-width="1.6" marker-end="url(#arrow-fo)" />
      <line x1="438" y1="45" x2="464" y2="45" stroke="#7ED957" stroke-width="1.6" marker-end="url(#arrow-fo)" />
      <line x1="580" y1="45" x2="606" y2="45" stroke="#7ED957" stroke-width="1.6" marker-end="url(#arrow-fo)" />

      <!-- Bottom row: Architecture blocks -->
      <rect x="14" y="108" width="212" height="68" rx="12" fill="#1E293B" stroke="#60A5FA" stroke-width="1.3" />
      <text x="120" y="135" text-anchor="middle" fill="#93C5FD" font-size="11.5" font-weight="700" font-family="Inter, sans-serif">Motor de Despacho (Haversine)</text>
      <text x="120" y="156" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Inter, sans-serif">Proximidade + fila + SLA</text>

      <rect x="254" y="108" width="212" height="68" rx="12" fill="#16324F" stroke="#7ED957" stroke-width="1.3" />
      <text x="360" y="135" text-anchor="middle" fill="#7ED957" font-size="11.5" font-weight="700" font-family="Inter, sans-serif">Java 21 · Spring Boot API</text>
      <text x="360" y="156" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Inter, sans-serif">JWT · JPA · OpenAPI/Swagger</text>

      <rect x="494" y="108" width="212" height="68" rx="12" fill="#0F2942" stroke="#F59E0B" stroke-width="1.3" />
      <text x="600" y="135" text-anchor="middle" fill="#FDE68A" font-size="11.5" font-weight="700" font-family="Inter, sans-serif">PostgreSQL + Trilha Imutável</text>
      <text x="600" y="156" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Inter, sans-serif">Auditoria por transição + CSAT</text>
    </svg>

    <!-- 4. Bitmon: Wire Format 64B + LAN P2P / Cloud Relay -->
    <svg v-else-if="id === 'bitmon'" viewBox="0 0 720 205" class="w-full h-auto" role="img" aria-label="Diagrama do Wire Format de 64 Bytes e Transporte P2P/Relay do Bitmon Protocol">
      <defs>
        <marker id="arrow-bm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#7ED957" />
        </marker>
      </defs>

      <!-- 64-byte packet layout -->
      <text x="16" y="20" fill="#CBD5E1" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">WIRE FORMAT — 64 BYTES FIXOS (BIG-ENDIAN)</text>
      <rect x="16" y="30" width="84" height="44" rx="6" fill="#183A63" stroke="#60A5FA" stroke-width="1.3" />
      <text x="58" y="49" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">Magic "BM"</text>
      <text x="58" y="64" text-anchor="middle" fill="#93C5FD" font-size="9.5" font-family="monospace">0x00..0x03</text>

      <rect x="106" y="30" width="130" height="44" rx="6" fill="#183A63" stroke="#60A5FA" stroke-width="1.3" />
      <text x="171" y="49" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">Nome UTF-8 (16B)</text>
      <text x="171" y="64" text-anchor="middle" fill="#93C5FD" font-size="9.5" font-family="monospace">0x04..0x13</text>

      <rect x="242" y="30" width="174" height="44" rx="6" fill="#16324F" stroke="#7ED957" stroke-width="1.3" />
      <text x="329" y="49" text-anchor="middle" fill="#7ED957" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">XP · Nível · Stats · BranchID</text>
      <text x="329" y="64" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="monospace">0x14..0x31 (Timestamps)</text>

      <rect x="422" y="30" width="144" height="44" rx="6" fill="#1E293B" stroke="#A78BFA" stroke-width="1.3" />
      <text x="494" y="49" text-anchor="middle" fill="#C4B5FD" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">Genesis DNA (80b)</text>
      <text x="494" y="64" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="monospace">0x32..0x3B</text>

      <rect x="572" y="30" width="132" height="44" rx="6" fill="#14532D" stroke="#7ED957" stroke-width="1.5" />
      <text x="638" y="49" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">CRC32 (IEEE)</text>
      <text x="638" y="64" text-anchor="middle" fill="#BBF7D0" font-size="9.5" font-family="monospace">0x3C..0x3F</text>

      <!-- Dual Transport -->
      <rect x="16" y="114" width="180" height="70" rx="12" fill="#183A63" stroke="#60A5FA" stroke-width="1.4" />
      <text x="106" y="141" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700" font-family="Inter, sans-serif">Clientes Nativos</text>
      <text x="106" y="160" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Inter, sans-serif">Go CLI · Rust Win32</text>
      <text x="106" y="174" text-anchor="middle" fill="#93C5FD" font-size="10" font-family="Inter, sans-serif">Android Kotlin · Python</text>

      <rect x="248" y="106" width="212" height="40" rx="10" fill="#16324F" stroke="#7ED957" stroke-width="1.3" />
      <text x="354" y="130" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-family="Inter, sans-serif">LAN P2P: UDP Broadcast (9999)</text>

      <rect x="248" y="154" width="212" height="40" rx="10" fill="#1E293B" stroke="#F59E0B" stroke-width="1.3" />
      <text x="354" y="178" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-family="Inter, sans-serif">Cross-NAT: Cloud Relay (6 dígitos)</text>

      <rect x="512" y="114" width="192" height="70" rx="12" fill="#0F2942" stroke="#7ED957" stroke-width="1.4" />
      <text x="608" y="142" text-anchor="middle" fill="#7ED957" font-size="12" font-weight="700" font-family="Inter, sans-serif">Outro Nó / Mídia</text>
      <text x="608" y="161" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Inter, sans-serif">Valida CRC32 + Mitose</text>
      <text x="608" y="175" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="Inter, sans-serif">HTTP Portal · QR · Arquivo</text>

      <path d="M 196 138 C 222 138 222 126 244 126" fill="none" stroke="#7ED957" stroke-width="1.6" marker-end="url(#arrow-bm)" />
      <path d="M 196 160 C 222 160 222 174 244 174" fill="none" stroke="#F59E0B" stroke-width="1.6" marker-end="url(#arrow-bm)" />
      <path d="M 460 126 C 484 126 484 140 508 140" fill="none" stroke="#7ED957" stroke-width="1.6" marker-end="url(#arrow-bm)" />
      <path d="M 460 174 C 484 174 484 158 508 158" fill="none" stroke="#F59E0B" stroke-width="1.6" marker-end="url(#arrow-bm)" />
    </svg>

    <!-- 5. Bleach Poems: CQRS + Redis Streams + SSE -->
    <svg v-else-if="id === 'bleach'" viewBox="0 0 720 205" class="w-full h-auto" role="img" aria-label="Diagrama CQRS, Redis Streams e SSE do Bleach Poems">
      <defs>
        <marker id="arrow-bp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#7ED957" />
        </marker>
      </defs>

      <rect x="16" y="64" width="144" height="76" rx="12" fill="#183A63" stroke="#60A5FA" stroke-width="1.5" />
      <text x="88" y="96" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="700" font-family="Inter, sans-serif">API Go</text>
      <text x="88" y="115" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Inter, sans-serif">Goroutines · SSE</text>
      <text x="88" y="130" text-anchor="middle" fill="#93C5FD" font-size="9.5" font-family="Inter, sans-serif">SSR Open Graph</text>

      <!-- Write model -->
      <rect x="210" y="16" width="210" height="58" rx="12" fill="#0F2942" stroke="#60A5FA" stroke-width="1.5" />
      <text x="315" y="42" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700" font-family="Inter, sans-serif">Write Model: PostgreSQL</text>
      <text x="315" y="60" text-anchor="middle" fill="#93C5FD" font-size="10" font-family="Inter, sans-serif">Fonte da Verdade (CQRS)</text>

      <!-- Read model + Streams -->
      <rect x="210" y="120" width="210" height="66" rx="12" fill="#16324F" stroke="#7ED957" stroke-width="1.5" />
      <text x="315" y="145" text-anchor="middle" fill="#7ED957" font-size="12" font-weight="700" font-family="Inter, sans-serif">Read Model: Redis</text>
      <text x="315" y="164" text-anchor="middle" fill="#FFFFFF" font-size="10" font-family="Inter, sans-serif">Cache O(1) + Redis Streams</text>
      <text x="315" y="178" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="Inter, sans-serif">Evento PoemViewed (sem lock)</text>

      <!-- Worker + SSE -->
      <rect x="474" y="64" width="230" height="76" rx="12" fill="#1E293B" stroke="#7ED957" stroke-width="1.5" />
      <text x="589" y="92" text-anchor="middle" fill="#7ED957" font-size="12" font-weight="700" font-family="Inter, sans-serif">Worker Go + Broker SSE</text>
      <text x="589" y="111" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-family="Inter, sans-serif">Ranking em tempo real</text>
      <text x="589" y="128" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Inter, sans-serif">Push HTTP unidirecional → React</text>

      <path d="M 160 88 C 184 88 184 45 206 45" fill="none" stroke="#60A5FA" stroke-width="1.6" marker-end="url(#arrow-bp)" />
      <path d="M 160 118 C 184 118 184 153 206 153" fill="none" stroke="#7ED957" stroke-width="1.6" marker-end="url(#arrow-bp)" />
      <path d="M 420 153 C 446 153 446 102 470 102" fill="none" stroke="#7ED957" stroke-width="1.6" marker-end="url(#arrow-bp)" />
    </svg>
  </div>
</template>
