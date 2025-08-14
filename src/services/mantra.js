const BASE_URI = "https://localhost:8032/morfinenroll/";
const DEFAULT_HEADERS = { "Content-Type": "application/json; charset=utf-8" };
const DEFAULT_TIMEOUT = 5000; // 5 seconds
const MAX_RETRIES = 2; // retry twice if network fails

// ======= API Functions =======
export const MorFinEnrollGetConnectedDevice = () =>
  postMorFinEnrollClient("getconnecteddevice");

export const CaptureFinger = (timeout, slap, FingerPosition, NFIQ_Quality) =>
  postMorFinEnrollClient("capture", {
    TimeOut: timeout,
    Slap: slap,
    FingerPosition,
    NFIQ_Quality,
  });

export const GetMorFinEnrollInfo = () =>
  postMorFinEnrollClient("info");

// ======= Core Fetch Function =======
async function postMorFinEnrollClient(method, body = null) {
  let attempt = 0;

  while (attempt <= MAX_RETRIES) {
    attempt++;
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT);

      const response = await fetch(BASE_URI + method, {
        method: "POST",
        headers: DEFAULT_HEADERS,
        body: body ? JSON.stringify(body) : null,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        return { httpStatus: false, err: getHttpError(response.status) };
      }

      const data = await response.json();
      return { httpStatus: true, data };
    } catch (error) {
      if (error.name === "AbortError") {
        console.warn(`Request timed out: ${method}`);
        return { httpStatus: false, err: "Request timed out" };
      }

      if (attempt <= MAX_RETRIES) {
        console.warn(`Retrying ${method}... (${attempt}/${MAX_RETRIES})`);
        continue; // retry on network failure
      }

      return { httpStatus: false, err: error.message || "Unhandled Exception" };
    }
  }
}

// ======= Error Mapping =======
function getHttpError(status) {
  switch (status) {
    case 0: return "Service Unavailable";
    case 404: return "Requested page not found";
    case 500: return "Internal Server Error";
    default: return `HTTP Error ${status}`;
  }
}
