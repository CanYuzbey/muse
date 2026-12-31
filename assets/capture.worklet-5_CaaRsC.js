(function(){"use strict";class r extends AudioWorkletProcessor{process(t){var e;const s=(e=t[0])==null?void 0:e[0];return s&&this.port.postMessage(s.slice()),!0}}registerProcessor("capture",r)})();
