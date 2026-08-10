-- AlterTable
ALTER TABLE "CartItem" ADD COLUMN     "courier" TEXT;

-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "city" TEXT,
ADD COLUMN     "postalCode" TEXT,
ADD COLUMN     "province" TEXT,
ADD COLUMN     "recipientName" TEXT,
ADD COLUMN     "recipientPhone" TEXT;

-- AlterTable
ALTER TABLE "OrderItem" ADD COLUMN     "courier" TEXT,
ADD COLUMN     "shippingCost" DECIMAL(65,30) NOT NULL DEFAULT 0,
ADD COLUMN     "trackingNumber" TEXT;

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "shippingJNE" DECIMAL(65,30) DEFAULT 0,
ADD COLUMN     "shippingJNT" DECIMAL(65,30) DEFAULT 0,
ADD COLUMN     "shippingSiCepat" DECIMAL(65,30) DEFAULT 0,
ADD COLUMN     "weight" INTEGER DEFAULT 0;
