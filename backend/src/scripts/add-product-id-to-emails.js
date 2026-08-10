"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var client_1 = require("@prisma/client");
var prisma = new client_1.PrismaClient();
function updateEmailsWithProductId() {
    return __awaiter(this, void 0, void 0, function () {
        var orderConfirmationEmails, _loop_1, _i, orderConfirmationEmails_1, email, statusUpdateEmails, _loop_2, _a, statusUpdateEmails_1, email;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    console.log('Starting to add productId to existing emails...');
                    return [4 /*yield*/, prisma.emailNotification.findMany({
                            where: {
                                type: 'ORDER_CONFIRMATION',
                                productId: null,
                            },
                        })];
                case 1:
                    orderConfirmationEmails = _b.sent();
                    console.log("Found ".concat(orderConfirmationEmails.length, " order confirmation emails without productId"));
                    _loop_1 = function (email) {
                        var order, subjectMatch, productNameInEmail, matchingItem;
                        return __generator(this, function (_c) {
                            switch (_c.label) {
                                case 0:
                                    if (!email.orderId)
                                        return [2 /*return*/, "continue"];
                                    return [4 /*yield*/, prisma.order.findUnique({
                                            where: { id: email.orderId },
                                            include: {
                                                items: {
                                                    include: {
                                                        product: true,
                                                    },
                                                },
                                            },
                                        })];
                                case 1:
                                    order = _c.sent();
                                    if (!order || order.items.length === 0)
                                        return [2 /*return*/, "continue"];
                                    subjectMatch = email.subject.match(/Pesanan Dikonfirmasi: (.+) dari/);
                                    if (!!subjectMatch) return [3 /*break*/, 4];
                                    if (!(order.items.length > 0)) return [3 /*break*/, 3];
                                    return [4 /*yield*/, prisma.emailNotification.update({
                                            where: { id: email.id },
                                            data: { productId: order.items[0].product.id },
                                        })];
                                case 2:
                                    _c.sent();
                                    console.log("Updated ORDER_CONFIRMATION email ".concat(email.id, " with productId ").concat(order.items[0].product.id, " (old format)"));
                                    _c.label = 3;
                                case 3: return [2 /*return*/, "continue"];
                                case 4:
                                    productNameInEmail = subjectMatch[1];
                                    matchingItem = order.items.find(function (item) { return item.product.name === productNameInEmail; });
                                    if (!matchingItem) return [3 /*break*/, 6];
                                    return [4 /*yield*/, prisma.emailNotification.update({
                                            where: { id: email.id },
                                            data: { productId: matchingItem.product.id },
                                        })];
                                case 5:
                                    _c.sent();
                                    console.log("Updated ORDER_CONFIRMATION email ".concat(email.id, " with productId ").concat(matchingItem.product.id));
                                    _c.label = 6;
                                case 6: return [2 /*return*/];
                            }
                        });
                    };
                    _i = 0, orderConfirmationEmails_1 = orderConfirmationEmails;
                    _b.label = 2;
                case 2:
                    if (!(_i < orderConfirmationEmails_1.length)) return [3 /*break*/, 5];
                    email = orderConfirmationEmails_1[_i];
                    return [5 /*yield**/, _loop_1(email)];
                case 3:
                    _b.sent();
                    _b.label = 4;
                case 4:
                    _i++;
                    return [3 /*break*/, 2];
                case 5: return [4 /*yield*/, prisma.emailNotification.findMany({
                        where: {
                            type: 'STATUS_UPDATE',
                            productId: null,
                        },
                    })];
                case 6:
                    statusUpdateEmails = _b.sent();
                    console.log("Found ".concat(statusUpdateEmails.length, " status update emails without productId"));
                    _loop_2 = function (email) {
                        var order, subjectMatch, productNameInEmail, matchingItem;
                        return __generator(this, function (_d) {
                            switch (_d.label) {
                                case 0:
                                    if (!email.orderId)
                                        return [2 /*return*/, "continue"];
                                    return [4 /*yield*/, prisma.order.findUnique({
                                            where: { id: email.orderId },
                                            include: {
                                                items: {
                                                    include: {
                                                        product: true,
                                                    },
                                                },
                                            },
                                        })];
                                case 1:
                                    order = _d.sent();
                                    if (!order || order.items.length === 0)
                                        return [2 /*return*/, "continue"];
                                    subjectMatch = email.subject.match(/(.+) dari .+ - Status:/);
                                    if (!!subjectMatch) return [3 /*break*/, 4];
                                    if (!(order.items.length > 0)) return [3 /*break*/, 3];
                                    return [4 /*yield*/, prisma.emailNotification.update({
                                            where: { id: email.id },
                                            data: { productId: order.items[0].product.id },
                                        })];
                                case 2:
                                    _d.sent();
                                    console.log("Updated STATUS_UPDATE email ".concat(email.id, " with productId ").concat(order.items[0].product.id, " (old format)"));
                                    _d.label = 3;
                                case 3: return [2 /*return*/, "continue"];
                                case 4:
                                    productNameInEmail = subjectMatch[1];
                                    matchingItem = order.items.find(function (item) { return item.product.name === productNameInEmail; });
                                    if (!matchingItem) return [3 /*break*/, 6];
                                    return [4 /*yield*/, prisma.emailNotification.update({
                                            where: { id: email.id },
                                            data: { productId: matchingItem.product.id },
                                        })];
                                case 5:
                                    _d.sent();
                                    console.log("Updated STATUS_UPDATE email ".concat(email.id, " with productId ").concat(matchingItem.product.id));
                                    _d.label = 6;
                                case 6: return [2 /*return*/];
                            }
                        });
                    };
                    _a = 0, statusUpdateEmails_1 = statusUpdateEmails;
                    _b.label = 7;
                case 7:
                    if (!(_a < statusUpdateEmails_1.length)) return [3 /*break*/, 10];
                    email = statusUpdateEmails_1[_a];
                    return [5 /*yield**/, _loop_2(email)];
                case 8:
                    _b.sent();
                    _b.label = 9;
                case 9:
                    _a++;
                    return [3 /*break*/, 7];
                case 10:
                    console.log('Finished updating emails with productId!');
                    return [2 /*return*/];
            }
        });
    });
}
updateEmailsWithProductId()
    .catch(function (error) {
    console.error('Error updating emails:', error);
    process.exit(1);
})
    .finally(function () { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, prisma.$disconnect()];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); });
