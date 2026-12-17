"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServiceRequestStatus = exports.ServiceRequestType = exports.BookingStatus = void 0;
var BookingStatus;
(function (BookingStatus) {
    BookingStatus["PENDING"] = "pending";
    BookingStatus["CONFIRMED"] = "confirmed";
    BookingStatus["COMPLETED"] = "completed";
    BookingStatus["CANCELLED"] = "cancelled";
})(BookingStatus || (exports.BookingStatus = BookingStatus = {}));
var ServiceRequestType;
(function (ServiceRequestType) {
    ServiceRequestType["KONSULTASI"] = "konsultasi";
    ServiceRequestType["HOME_CARE"] = "home_care";
    ServiceRequestType["DARURAT"] = "darurat";
    ServiceRequestType["PENUNJANG"] = "penunjang";
})(ServiceRequestType || (exports.ServiceRequestType = ServiceRequestType = {}));
var ServiceRequestStatus;
(function (ServiceRequestStatus) {
    ServiceRequestStatus["NEW"] = "new";
    ServiceRequestStatus["PROCESSED"] = "processed";
    ServiceRequestStatus["DONE"] = "done";
})(ServiceRequestStatus || (exports.ServiceRequestStatus = ServiceRequestStatus = {}));
//# sourceMappingURL=enums.js.map