--
-- PostgreSQL database dump
--

\restrict RkxFxBhWN37BNdDBRdJa6TLiHgrJGvDna5B9oMeKuMgtbhguJ8LpTiUKtqGL0J0

-- Dumped from database version 15.15 (Homebrew)
-- Dumped by pg_dump version 15.15 (Homebrew)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: OrderStatus; Type: TYPE; Schema: public; Owner: jasmine
--

CREATE TYPE public."OrderStatus" AS ENUM (
    'PENDING',
    'PROCESSING',
    'SHIPPED',
    'DELIVERED',
    'CANCELLED'
);


ALTER TYPE public."OrderStatus" OWNER TO jasmine;

--
-- Name: Role; Type: TYPE; Schema: public; Owner: jasmine
--

CREATE TYPE public."Role" AS ENUM (
    'SELLER',
    'CUSTOMER'
);


ALTER TYPE public."Role" OWNER TO jasmine;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: Cart; Type: TABLE; Schema: public; Owner: jasmine
--

CREATE TABLE public."Cart" (
    id integer NOT NULL,
    "userId" integer NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."Cart" OWNER TO jasmine;

--
-- Name: CartItem; Type: TABLE; Schema: public; Owner: jasmine
--

CREATE TABLE public."CartItem" (
    id integer NOT NULL,
    "cartId" integer NOT NULL,
    "productId" integer NOT NULL,
    quantity integer NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    note text,
    courier text
);


ALTER TABLE public."CartItem" OWNER TO jasmine;

--
-- Name: CartItem_id_seq; Type: SEQUENCE; Schema: public; Owner: jasmine
--

CREATE SEQUENCE public."CartItem_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public."CartItem_id_seq" OWNER TO jasmine;

--
-- Name: CartItem_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: jasmine
--

ALTER SEQUENCE public."CartItem_id_seq" OWNED BY public."CartItem".id;


--
-- Name: Cart_id_seq; Type: SEQUENCE; Schema: public; Owner: jasmine
--

CREATE SEQUENCE public."Cart_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public."Cart_id_seq" OWNER TO jasmine;

--
-- Name: Cart_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: jasmine
--

ALTER SEQUENCE public."Cart_id_seq" OWNED BY public."Cart".id;


--
-- Name: EmailNotification; Type: TABLE; Schema: public; Owner: jasmine
--

CREATE TABLE public."EmailNotification" (
    id integer NOT NULL,
    "userId" integer NOT NULL,
    type text NOT NULL,
    subject text NOT NULL,
    content text NOT NULL,
    "orderId" integer,
    read boolean DEFAULT false NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "productId" integer
);


ALTER TABLE public."EmailNotification" OWNER TO jasmine;

--
-- Name: EmailNotification_id_seq; Type: SEQUENCE; Schema: public; Owner: jasmine
--

CREATE SEQUENCE public."EmailNotification_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public."EmailNotification_id_seq" OWNER TO jasmine;

--
-- Name: EmailNotification_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: jasmine
--

ALTER SEQUENCE public."EmailNotification_id_seq" OWNED BY public."EmailNotification".id;


--
-- Name: Order; Type: TABLE; Schema: public; Owner: jasmine
--

CREATE TABLE public."Order" (
    id integer NOT NULL,
    "userId" integer NOT NULL,
    status public."OrderStatus" DEFAULT 'PENDING'::public."OrderStatus" NOT NULL,
    total numeric(65,30) NOT NULL,
    address text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    city text,
    "postalCode" text,
    province text,
    "recipientName" text,
    "recipientPhone" text
);


ALTER TABLE public."Order" OWNER TO jasmine;

--
-- Name: OrderItem; Type: TABLE; Schema: public; Owner: jasmine
--

CREATE TABLE public."OrderItem" (
    id integer NOT NULL,
    "orderId" integer NOT NULL,
    "productId" integer NOT NULL,
    quantity integer NOT NULL,
    price numeric(65,30) NOT NULL,
    note text,
    courier text,
    "shippingCost" numeric(65,30) DEFAULT 0 NOT NULL,
    "trackingNumber" text
);


ALTER TABLE public."OrderItem" OWNER TO jasmine;

--
-- Name: OrderItem_id_seq; Type: SEQUENCE; Schema: public; Owner: jasmine
--

CREATE SEQUENCE public."OrderItem_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public."OrderItem_id_seq" OWNER TO jasmine;

--
-- Name: OrderItem_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: jasmine
--

ALTER SEQUENCE public."OrderItem_id_seq" OWNED BY public."OrderItem".id;


--
-- Name: Order_id_seq; Type: SEQUENCE; Schema: public; Owner: jasmine
--

CREATE SEQUENCE public."Order_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public."Order_id_seq" OWNER TO jasmine;

--
-- Name: Order_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: jasmine
--

ALTER SEQUENCE public."Order_id_seq" OWNED BY public."Order".id;


--
-- Name: Product; Type: TABLE; Schema: public; Owner: jasmine
--

CREATE TABLE public."Product" (
    id integer NOT NULL,
    name text NOT NULL,
    description text NOT NULL,
    price numeric(65,30) NOT NULL,
    stock integer NOT NULL,
    sku text NOT NULL,
    category text NOT NULL,
    images text[],
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "sizeChart" text,
    "storeId" integer
);


ALTER TABLE public."Product" OWNER TO jasmine;

--
-- Name: Product_id_seq; Type: SEQUENCE; Schema: public; Owner: jasmine
--

CREATE SEQUENCE public."Product_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public."Product_id_seq" OWNER TO jasmine;

--
-- Name: Product_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: jasmine
--

ALTER SEQUENCE public."Product_id_seq" OWNED BY public."Product".id;


--
-- Name: Store; Type: TABLE; Schema: public; Owner: jasmine
--

CREATE TABLE public."Store" (
    id integer NOT NULL,
    name text NOT NULL,
    slug text NOT NULL,
    description text,
    "logoUrl" text,
    "sellerId" integer NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."Store" OWNER TO jasmine;

--
-- Name: Store_id_seq; Type: SEQUENCE; Schema: public; Owner: jasmine
--

CREATE SEQUENCE public."Store_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public."Store_id_seq" OWNER TO jasmine;

--
-- Name: Store_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: jasmine
--

ALTER SEQUENCE public."Store_id_seq" OWNED BY public."Store".id;


--
-- Name: User; Type: TABLE; Schema: public; Owner: jasmine
--

CREATE TABLE public."User" (
    id integer NOT NULL,
    email text NOT NULL,
    password text NOT NULL,
    name text DEFAULT ''::text NOT NULL,
    phone text DEFAULT ''::text NOT NULL,
    role public."Role" DEFAULT 'CUSTOMER'::public."Role" NOT NULL,
    "hashedRefreshToken" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."User" OWNER TO jasmine;

--
-- Name: User_id_seq; Type: SEQUENCE; Schema: public; Owner: jasmine
--

CREATE SEQUENCE public."User_id_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public."User_id_seq" OWNER TO jasmine;

--
-- Name: User_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: jasmine
--

ALTER SEQUENCE public."User_id_seq" OWNED BY public."User".id;


--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: jasmine
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO jasmine;

--
-- Name: Cart id; Type: DEFAULT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."Cart" ALTER COLUMN id SET DEFAULT nextval('public."Cart_id_seq"'::regclass);


--
-- Name: CartItem id; Type: DEFAULT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."CartItem" ALTER COLUMN id SET DEFAULT nextval('public."CartItem_id_seq"'::regclass);


--
-- Name: EmailNotification id; Type: DEFAULT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."EmailNotification" ALTER COLUMN id SET DEFAULT nextval('public."EmailNotification_id_seq"'::regclass);


--
-- Name: Order id; Type: DEFAULT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."Order" ALTER COLUMN id SET DEFAULT nextval('public."Order_id_seq"'::regclass);


--
-- Name: OrderItem id; Type: DEFAULT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."OrderItem" ALTER COLUMN id SET DEFAULT nextval('public."OrderItem_id_seq"'::regclass);


--
-- Name: Product id; Type: DEFAULT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."Product" ALTER COLUMN id SET DEFAULT nextval('public."Product_id_seq"'::regclass);


--
-- Name: Store id; Type: DEFAULT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."Store" ALTER COLUMN id SET DEFAULT nextval('public."Store_id_seq"'::regclass);


--
-- Name: User id; Type: DEFAULT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."User" ALTER COLUMN id SET DEFAULT nextval('public."User_id_seq"'::regclass);


--
-- Data for Name: Cart; Type: TABLE DATA; Schema: public; Owner: jasmine
--

COPY public."Cart" (id, "userId", "createdAt") FROM stdin;
1	2	2025-12-07 02:36:09.754
\.


--
-- Data for Name: CartItem; Type: TABLE DATA; Schema: public; Owner: jasmine
--

COPY public."CartItem" (id, "cartId", "productId", quantity, "createdAt", note, courier) FROM stdin;
\.


--
-- Data for Name: EmailNotification; Type: TABLE DATA; Schema: public; Owner: jasmine
--

COPY public."EmailNotification" (id, "userId", type, subject, content, "orderId", read, "createdAt", "productId") FROM stdin;
\.


--
-- Data for Name: Order; Type: TABLE DATA; Schema: public; Owner: jasmine
--

COPY public."Order" (id, "userId", status, total, address, "createdAt", city, "postalCode", province, "recipientName", "recipientPhone") FROM stdin;
\.


--
-- Data for Name: OrderItem; Type: TABLE DATA; Schema: public; Owner: jasmine
--

COPY public."OrderItem" (id, "orderId", "productId", quantity, price, note, courier, "shippingCost", "trackingNumber") FROM stdin;
\.


--
-- Data for Name: Product; Type: TABLE DATA; Schema: public; Owner: jasmine
--

COPY public."Product" (id, name, description, price, stock, sku, category, images, "createdAt", "sizeChart", "storeId") FROM stdin;
1	Jersey Timberwolves	Jersey dengan berbagai warna yang menarik. Silakan request warna di kolom "pesan ke penjual"	1960000.000000000000000000000000000000	15	SKU-1765198047826	Olahraga	{files-1765198047814-152456780.webp,files-1765198047818-427093952.jpg,files-1765198047819-299357537.jpg}	2025-12-08 12:47:27.827	M\r\nL\r\nXL\r\nXXL	1
2	Jersey Warriors	Jersey dengan berbagai warna yang menarik. Silakan request warna di kolom "pesan ke penjual"	1999000.000000000000000000000000000000	15	SKU-1765200816931	Olahraga	{files-1765200816923-935293055.jpg,files-1765200816924-934822476.jpg,files-1765200816924-581371496.jpg,files-1765200816927-940530127.jpg}	2025-12-08 13:33:36.931	M\r\nL\r\nXL	1
3	Jersey Suns	Jersey dengan berbagai warna yang menarik. Silakan request warna di kolom "pesan ke penjual"	1987000.000000000000000000000000000000	14	SKU-1765200855591	Olahraga	{files-1765200855582-867584315.jpg,files-1765200855583-819900870.jpg,files-1765200855585-117211350.jpg,files-1765200855588-18194174.webp}	2025-12-08 13:34:15.592	S\r\nM\r\nL	1
4	Jersey Nuggets	Jersey dengan berbagai warna yang menarik. Silakan request warna di kolom "pesan ke penjual" saat checkout	1643000.000000000000000000000000000000	20	SKU-1765201001869	Olahraga	{files-1765201001861-906990999.jpg,files-1765201001863-949525252.webp,files-1765201001865-287719169.webp,files-1765201001866-470800729.webp}	2025-12-08 13:36:41.87	M\r\nL\r\nXL\r\nXXL	1
5	Jersey Mavericks	Jersey dengan berbagai warna yang menarik. Silakan request warna di kolom "pesan ke penjual" saat checkout	1589000.000000000000000000000000000000	17	SKU-1765201038372	Olahraga	{files-1765201038365-53532986.jpg,files-1765201038366-522233956.jpg,files-1765201038366-481716865.jpg,files-1765201038366-736104519.jpg,files-1765201038369-392549114.webp}	2025-12-08 13:37:18.373	M\r\nL\r\nXL	1
6	Under Armour Stephen Curry	Dirancang khusus untuk pemain yang eksplosif, sepatu ini memberikan kombinasi sempurna antara kecepatan dan perlindungan. Tidak ada lagi cerita tergelincir saat melakukan crossover atau drive ke ring lawan.\r\n\r\nFitur Kunci untuk Kemenangan:\r\n\r\nUltimate Traction: Pola outsole yang agresif memberikan cengkeraman "menggigit" dan bengkelecit yang tajam di lapangan kayu maupun sintetis.\r\n\r\nAnkle Lockdown System: Desain collar yang memeluk mata kaki memberikan stabilitas ekstra, mengurangi risiko cedera engkel saat mendarat.\r\n\r\nResponsive Cushion: Bantalan empuk namun responsif, mengembalikan energi di setiap lompatan dan lari cepat (sprint).\r\n\r\nBreathable Upper: Material jaring yang kuat namun ringan, menjaga kaki tetap sejuk meski di kuarter terakhir.	2967000.000000000000000000000000000000	10	SKU-1765201357111	Olahraga	{files-1765201357107-231136547.jpg}	2025-12-08 13:42:37.112	42 cm\r\n42.5 cm\r\n43 cm\r\n44 cm	1
7	Nike LeBron 18	Dirancang khusus untuk pemain yang eksplosif, sepatu ini memberikan kombinasi sempurna antara kecepatan dan perlindungan. Tidak ada lagi cerita tergelincir saat melakukan crossover atau drive ke ring lawan.\r\n\r\nFitur Kunci untuk Kemenangan:\r\n\r\nUltimate Traction: Pola outsole yang agresif memberikan cengkeraman "menggigit" dan bengkelecit yang tajam di lapangan kayu maupun sintetis.\r\n\r\nAnkle Lockdown System: Desain collar yang memeluk mata kaki memberikan stabilitas ekstra, mengurangi risiko cedera engkel saat mendarat.\r\n\r\nResponsive Cushion: Bantalan empuk namun responsif, mengembalikan energi di setiap lompatan dan lari cepat (sprint).\r\n\r\nBreathable Upper: Material jaring yang kuat namun ringan, menjaga kaki tetap sejuk meski di kuarter terakhir.	2999000.000000000000000000000000000000	13	SKU-1765201413863	Olahraga	{files-1765201413860-661503072.webp}	2025-12-08 13:43:33.864	42.5 cm\r\n43 cm\r\n45 cm	1
8	Adidas Dame 9	Dirancang khusus untuk pemain yang eksplosif, sepatu ini memberikan kombinasi sempurna antara kecepatan dan perlindungan. Tidak ada lagi cerita tergelincir saat melakukan crossover atau drive ke ring lawan.\r\n\r\nFitur Kunci untuk Kemenangan:\r\n\r\nUltimate Traction: Pola outsole yang agresif memberikan cengkeraman "menggigit" dan bengkelecit yang tajam di lapangan kayu maupun sintetis.\r\n\r\nAnkle Lockdown System: Desain collar yang memeluk mata kaki memberikan stabilitas ekstra, mengurangi risiko cedera engkel saat mendarat.\r\n\r\nResponsive Cushion: Bantalan empuk namun responsif, mengembalikan energi di setiap lompatan dan lari cepat (sprint).\r\n\r\nBreathable Upper: Material jaring yang kuat namun ringan, menjaga kaki tetap sejuk meski di kuarter terakhir.	2766000.000000000000000000000000000000	15	SKU-1765201469678	Olahraga	{files-1765201469676-396562096.webp}	2025-12-08 13:44:29.679	43 cm\r\n43.5 cm\r\n44 cm\r\n45 cm	1
9	Sweater Stone Island	Tampil berkelas dengan signature piece yang tak lekang oleh waktu. Sweater ini hadir dengan material rajut premium (ribbed knit) yang tebal namun tetap nyaman di kulit. Dilengkapi dengan badge kompas ikonik di lengan kiri yang menjadi simbol status dan kualitas.\r\n\r\nDetail Produk:\r\n\r\nSignature Style: Desain raglan sleeve memberikan siluet bahu yang tegas dan maskulin.\r\n\r\nPremium Material: Bahan rajut halus, hangat dipakai di cuaca dingin/ber-AC, tidak gatal.\r\n\r\nIconic Badge: Detachable compass patch (bisa dilepas pasang) pada lengan kiri.\r\n\r\nVersatile: Warna Navy yang elegan, mudah dipadukan dengan celana cargo, jeans, atau chino.	1230000.000000000000000000000000000000	5	SKU-1765201707630	Fashion	{files-1765201707626-25759076.jpg}	2025-12-08 13:48:27.631	M\r\nL\r\nXL	1
10	Jeans Unisex	Cari celana jeans yang nggak bikin sesak? Ini jawabannya. Dengan potongan relaxed fit yang longgar dan bahan denim yang lembut, celana ini memberikan kenyamanan maksimal untuk aktivitasmu seharian. Warna biru mudanya yang fresh bikin tampilan kamu terlihat lebih cerah dan santai.\r\n\r\nKenapa kamu bakal suka:\r\n\r\n- Comfort Fit: Potongan lurus yang tidak ketat di paha, bebas bergerak.\r\n\r\n- Soft Denim: Bahan tidak kaku dan tidak panas.\r\n\r\n- Easy Styling: Gampang dipadukan dengan kaos polos, kemeja flanel, atau hoodie favoritmu.\r\n\r\nSpesifikasi:\r\n\r\n- Model: Straight / Relaxed Leg\r\n\r\n- Warna: Light Bio Wash (Biru Muda)\r\n\r\n- Bahan: Denim Non-Stretch (Tebal tapi adem)	399000.000000000000000000000000000000	10	SKU-1765201834790	Fashion	{files-1765201834787-825152598.jpg}	2025-12-08 13:50:34.791	38 cm\r\n39 cm\r\n40 cm\r\n41 cm\r\n42 cm	1
15	Samsung 32 Inch HD TV	Nikmati pengalaman menonton yang lebih hidup dengan TV LED Samsung 32 inch. Dilengkapi teknologi Clean View yang mengurangi noise dan gangguan, menghasilkan kualitas gambar yang jernih dan tajam. Warna yang dihasilkan lebih kaya dan alami berkat fitur Wide Color Enhancer, membuat film favorit keluarga terasa lebih nyata.\r\n\r\nKeunggulan:\r\n\r\n- HD Picture Quality: Resolusi tinggi yang memanjakan mata dengan detail tajam.\r\n\r\n- ConnectShare Movie: Cukup colok flashdisk/USB, langsung bisa nonton film, putar musik, atau lihat foto di layar lebar.\r\n\r\n- Suara Menggelegar: Kualitas audio Dolby Digital Plus yang jernih.\r\n\r\n- Desain Slim: Bingkai tipis yang elegan, mempercantik interior ruangan Anda.\r\n\r\nSpesifikasi Singkat:\r\n\r\n- Ukuran Layar: 32 Inci\r\n\r\n- Resolusi: 1366 x 768 (HD)\r\n\r\n- Port: HDMI, USB, Audio Out	3200000.000000000000000000000000000000	5	SKU-1765202612840	Elektronik	{files-1765202612836-647972262.jpeg}	2025-12-08 14:03:32.841	\N	1
16	Macbook M2 PRO 16 inch 521 GB	Tingkatkan produktivitas Anda ke level tertinggi dengan MacBook Pro 16 inci. Ditenagai oleh chip Apple Silicon yang super kencang, laptop ini mampu melibas tugas berat mulai dari coding, rendering video 4K/8K, hingga desain 3D tanpa lag. Layarnya yang luas dan tajam membuat mata tidak cepat lelah saat bekerja berjam-jam.\r\n\r\nFitur Unggulan:\r\n\r\n- Layar Liquid Retina XDR: Kualitas gambar terbaik dengan hitam pekat dan refresh rate 120Hz (ProMotion) yang super mulus.\r\n\r\n- Baterai Tahan Lama: Bisa dipakai seharian tanpa perlu cari colokan.\r\n\r\n- Connectivity Lengkap: Sudah ada port HDMI, Slot SD Card, dan MagSafe 3. Tidak perlu dongle lagi!\r\n\r\n- Audio Studio: 6-speaker system dengan spatial audio yang menggelegar.\r\n\r\nSpesifikasi:\r\n\r\n- Chip: Apple M2 Pro \r\n\r\n- RAM: 16GB \r\n\r\n- SSD: 512GB\r\n\r\n- Warna: Space Gray / Silver\r\n\r\nSilakan request di kotak "pesan untuk penjual"	35000000.000000000000000000000000000000	5	SKU-1765202851610	Elektronik	{files-1765202851606-122922934.jpeg}	2025-12-08 14:07:31.611	\N	1
17	iPad Air 5 (Generasi ke-5, 2022) 256GB WiFI only	Rasakan kecepatan luar biasa dengan iPad Air 5 yang ditenagai oleh Chip Apple M1. Tablet ini sanggup melibas aplikasi berat seperti video editing 4K, desain grafis, hingga gaming berat tanpa lag. Desainnya yang ramping dan ringan membuatnya mudah dibawa ke kampus atau kantor.\r\n\r\nFitur Pro:\r\n\r\n- M1 Chip Power: Performa setara MacBook, multitasking super lancar.\r\n\r\n- Layar Liquid Retina 10.9": Tampilan jernih, warna akurat (P3 Wide Color), dan nyaman di mata.\r\n\r\n- Center Stage Camera: Kamera depan Ultra Wide 12MP yang otomatis mengikuti gerakan Anda saat video call (Zoom/Meet).\r\n\r\n- Support Aksesoris: Kompatibel dengan Apple Pencil Gen 2 dan Magic Keyboard (dijual terpisah).\r\n\r\nSpesifikasi:\r\n\r\n- Chip: Apple M1 (8-core CPU, 8-core GPU)\r\n\r\n- Penyimpanan: 64GB / 256GB (Pilih Varian)\r\n\r\n- Konektivitas: WiFi Only / WiFi + Cellular\r\n\r\n- Warna : 5 varian warna pastel, yaitu Space Gray, Starlight, Pink, Purple, dan Blue.\r\n\r\nSilakan request di kotak "pesan kepada penjual"	9900000.000000000000000000000000000000	5	SKU-1765203216928	Elektronik	{files-1765203216924-450332259.jpeg}	2025-12-08 14:13:36.929	\N	1
11	Correction Tape Joyko 12 mm	Salah tulis? Hapus instan tanpa kotor dengan Joyko Correction Tape CT-522. Tipe-X model pita/kertas ini sangat praktis digunakan, tidak perlu menunggu kering seperti tipe-x cair. Hasil koreksi rata, bersih, dan bisa langsung ditulisi kembali.\r\n\r\nKeunggulan Produk:\r\n\r\n- Panjang Ekstra: Isi pita hingga 12 meter, awet untuk penggunaan jangka panjang.\r\n\r\n- Cepat & Bersih: Koreksi instan tanpa noda, kertas tetap rapi.\r\n\r\n- Nyaman Digenggam: Desain ergonomis yang pas di tangan.\r\n\r\n- Lebar Pita Standar: 5mm, pas untuk menutupi tulisan pada buku tulis maupun dokumen ketikan.	10000.000000000000000000000000000000	20	SKU-1765201943753	Perlengkapan Belajar	{files-1765201943749-30761340.jpg}	2025-12-08 13:52:23.754	\N	1
14	Binder Clip B5	Catat materi kuliah atau sekolah jadi lebih rapi dan terorganisir dengan Binder B5 ini. Desainnya simpel, ringan dibawa ke mana-mana, dan pastinya bisa diisi ulang (refillable) sesuka hati. Nggak perlu bawa banyak buku, cukup satu binder untuk semua mata pelajaran!\r\n\r\nFitur Lengkap:\r\n\r\n- Warna: Biru (Sesuai Foto).\r\n\r\n- Ukuran: B5 (Standard Pelajar/Mahasiswa).\r\n\r\n- Include Divider: Sudah dapat 4 pembatas warna-warni (Kuning, Oranye, Hijau, Biru) untuk memisahkan bab/matkul.\r\n\r\n- Slot Kartu: Ada kantong selipan di bagian cover dalam untuk taruh jadwal atau kertas penting.\r\n\r\n- Ring Kuat: Mekanisme ring yang mudah dibuka-tutup tapi mengunci dengan kuat.	23500.000000000000000000000000000000	20	SKU-1765202351944	Perlengkapan Belajar	{files-1765202351939-954687945.webp}	2025-12-08 13:59:11.944	\N	1
13	Faber Castel 2B	Jangan pertaruhkan nilai ujianmu dengan pensil abal-abal! Gunakan Faber-Castell 2B Castell 9000, satu-satunya pensil yang sudah teruji 100% terbaca oleh scanner komputer (OMR & DMR). Dengan teknologi SV Bonding, isi pensil ini kuat dan tidak mudah patah saat diraut atau ditekan.\r\n\r\nKenapa wajib pakai ini saat ujian?\r\n\r\n- Computer Readable: Hitam pekat dan terbaca sempurna oleh mesin scanner LJK.\r\n\r\n- Anti-Patah: Teknologi SV Bonding membuat isi pensil menyatu kuat dengan kayu.\r\n\r\n- Mudah Dihapus: Tidak meninggalkan bekas kotor yang mengganggu pembacaan scanner.\r\n\r\n- Kayu Eco-Friendly: Kayu berkualitas yang mudah diraut dan ramah lingkungan.\r\n\r\nSpesifikasi:\r\n\r\n- Tipe: Castell 9000 2B\r\n\r\n- Grade: 2B (Hitam Pekat)\r\n\r\n- Cocok untuk: Menulis, Menggambar, dan Ujian Nasional/CPNS.\r\n\r\nHarga yang tertera untuk per box	20000.000000000000000000000000000000	10	SKU-1765202254191	Perlengkapan Belajar	{files-1765202254187-113404526.jpeg}	2025-12-08 13:57:34.192	\N	1
12	Pulpen Sarasa 0.5 Black	Rasakan pengalaman menulis yang super lancar dengan Zebra Sarasa Clip. Pulpen gel ini menggunakan tinta berbasis air yang pekat, cepat kering, dan tidak mudah blobor (anti-smudge), sehingga kertas tetap bersih dan rapi. Dilengkapi dengan rubber grip yang empuk, membuat jari tidak sakit meski menulis dalam waktu lama.\r\n\r\nKeunggulan Utama:\r\n\r\n- Smooth Writing: Tinta mengalir lancar tanpa putus-putus.\r\n\r\n- Quick Dry: Tinta cepat kering, aman untuk pengguna tangan kiri (kidal).\r\n\r\n- Binder Clip: Klip per yang kuat dan fleksibel, bisa dijepit di buku tebal atau saku tanpa takut patah.\r\n\r\n- Water Based Pigment: Warna hitam yang pekat dan tahan air.\r\n\r\nSpesifikasi:\r\n\r\n- Merk: Zebra\r\n\r\n- Tipe: Sarasa Clip (Retractable / Cetek)\r\n\r\n- Ketebalan Tip: 0.5 mm\r\n\r\n- Warna Tinta: Hitam	15000.000000000000000000000000000000	20	SKU-1765202031245	Perlengkapan Belajar	{files-1765202031242-30674437.jpeg}	2025-12-08 13:53:51.246	\N	1
19	Jaket Varsity DR MR X	Tampil beda dan tunjukkan attitude Anda dengan Jaket Varsity DR MR X. Jaket ini bukan sekadar luaran biasa, tapi statement piece yang memadukan gaya college klasik dengan sentuhan dark urban. Detail patch dan bordir berkualitas tinggi (seperti logo DR MR, huruf X, dan angka 08) membuatnya terlihat eksklusif dan anti-mainstream.\r\n\r\nDetail yang Bikin Keren:\r\n\r\n- Bold Graphics: Grafis tebal "DR MR" dan "X" dengan pesan motivasi: "a winner is a dreamer who never gives up".\r\n\r\n- Two-Tone Material: Kombinasi bahan utama yang nyaman (Fleece/Wol) dan lengan faux leather (kulit sintetis) yang elegan.\r\n\r\n- Ribbed Trim: Manset dan kerah bergaris menjaga kehangatan dan menambah kesan klasik.\r\n\r\n- Kancing Snap Button: Penutup depan menggunakan kancing tekan (snap button) yang kuat.	450000.000000000000000000000000000000	7	SKU-1765204453684	Fashion	{files-1765204453677-957742878.webp}	2025-12-08 14:34:13.685	S\r\nM\r\nL\r\nXL	1
18	Kertas Lipat SiDU (Origami) 16x16cm	Ajak si kecil berkreasi dan mengasah motorik halusnya dengan Kertas Lipat SiDU Original. Kertas origami berkualitas premium ini memiliki warna yang cerah dan variatif, sangat efektif untuk menstimulasi imajinasi dan kemampuan fokus anak.\r\n\r\nMengapa SiDU Origami Pilihan Terbaik?\r\n\r\n- Stimulasi Otak: Melatih kesabaran, fokus, dan koordinasi tangan-mata anak saat melipat.\r\n\r\n- Warna Cerah & Lengkap: Tersedia dalam banyak warna dasar dan sekunder untuk kreasi tanpa batas.\r\n\r\n- Kualitas Kertas Terbaik: Kertas tidak mudah sobek, lipatan rapi, dan mudah dibentuk.\r\n\r\n- Isi Banyak: Satu pak berisi 100 Lembar, cukup untuk berbagai proyek sekolah atau bermain.\r\n\r\nSpesifikasi:\r\n\r\n- Merk: SiDU (Sinarmas)\r\n\r\n- Ukuran: 16 cm x 16 cm (ukuran standar)\r\n\r\n- Isi: 100 Lembar / Pak	3000.000000000000000000000000000000	20	SKU-1765203915515	Perlengkapan Belajar	{files-1765203915511-253215443.jpg}	2025-12-08 14:25:15.515	\N	1
20	Mouse Gaming Wired RGB	Tingkatkan setup gaming Anda dengan Mouse Kabel RGB ini! Dilengkapi lampu RGB breathing warna-warni di sepanjang pinggiran mouse yang menciptakan suasana gaming yang keren. Mouse ini menawarkan presisi yang andal dengan sensor optik dan tombol DPI yang mudah diatur.\r\n\r\nFitur Gacor:\r\n\r\n- Rainbow RGB Light: Efek lampu RGB running yang bikin tampilan PC atau laptop Anda makin kece.\r\n\r\n- Adjustable DPI: Tombol pengatur DPI (sensitivitas) untuk perpindahan presisi yang cepat (misalnya: saat sniping di game FPS).\r\n\r\n- Koneksi Stabil: Menggunakan kabel USB, dijamin koneksi stabil tanpa delay (lag) dan tidak perlu khawatir kehabisan baterai.\r\n\r\n- Ergonomic Shape: Nyaman digenggam, mengurangi kelelahan pergelangan tangan saat sesi gaming panjang.	150000.000000000000000000000000000000	9	SKU-1765204868278	Elektronik	{files-1765204868274-149019668.jpg}	2025-12-08 14:41:08.279	\N	1
21	Topi Cap Ikan Skeleton	Bosan dengan topi yang gitu-gitu aja? Topi Cap Ikan Skeleton ini adalah statement piece yang wajib kamu punya! Bordiran tulangnya yang detail dan mata merah yang tajam memberikan kesan edgy dan unik. Ditambah aksen camouflage (camo) di bagian bawah lidah topi, bikin gaya kamu makin nggak terduga.\r\n\r\nDetail Produk:\r\n\r\n- Bordir Premium: Gambar ikan skeleton dibordir tebal dan rapi, dijamin tidak mudah rusak atau lepas.\r\n\r\n- Aksen Camo: Motif camo di balik lidah topi menambah sentuhan urban dan anti-mainstream.\r\n\r\n- Warna Khaki: Warna dasar Khaki/Beige yang netral, mudah dipadukan dengan outfit warna gelap maupun terang.\r\n\r\n- Ventilasi: Terdapat lubang udara bordir di atas topi agar kepala tidak panas.	120000.000000000000000000000000000000	11	SKU-1765205369893	Fashion	{files-1765205369888-832887056.jpg}	2025-12-08 14:49:29.893	\N	1
22	Hoodie Oversize Navy Blue	Rasakan kehangatan maksimal dengan Hoodie Oversize ini. Dibuat dari bahan fleece premium yang lembut di bagian dalam, jaket ini sangat nyaman dipakai seharian penuh, baik untuk bersantai di rumah maupun hangout santai. Model oversize-nya memberikan siluet yang keren dan kekinian.\r\n\r\nKeunggulan Bahan:\r\n\r\n- Bahan Tebal: Fleece / Cotton Terry yang tebal namun tetap adem.\r\n\r\n- Fit Oversize: Potongan longgar yang cocok untuk gaya streetwear.\r\n\r\n- Kantung Kangaroo: Kantung depan yang luas, praktis untuk menyimpan tangan atau barang kecil.\r\n\r\n- Ribbed Cuff & Hem: Manset dan karet pinggang yang elastis, menjaga bentuk jaket tetap rapi.\r\n\r\nSpesifikasi:\r\n\r\n- Warna: Navy Blue\r\n\r\n- Print: Sablon Kuat (Sunday Running Club)	280000.000000000000000000000000000000	10	SKU-1765205561625	Fashion	{files-1765205561619-354617198.webp}	2025-12-08 14:52:41.626	S\r\nM\r\nL\r\nXL	1
23	LOS ANGELES LAKERS JERSEY COLLECTION - BE PART OF THE LEGACY	Setiap jersey dalam koleksi ini dibuat dengan material jaring (mesh) berteknologi tinggi yang ringan dan cepat kering, meniru kualitas Nike Dri-FIT yang menjaga tubuh tetap sejuk dan nyaman di bawah tekanan. Detail cetakan atau bordir angka dan nama tim dibuat presisi dan tahan lama.\r\n\r\nVarian Edisi & Warna:\r\n\r\n1. Icon Edition (Ungu Klasik):\r\n\r\n- Warna Ungu khas Lakers dengan aksen Kuning Emas dan trim Hitam.\r\n\r\n- Jersey ini menampilkan Angka 23 (LeBron James).\r\n\r\n- Detail tag "Leave a Legacy" di bagian bawah.\r\n\r\n2. Association Edition (Putih Bersih):\r\n\r\n- Warna dasar Putih yang clean dan elegan dengan tulisan "LAKERS" berwarna Ungu dan Kuning Emas.\r\n\r\n- Jersey ini tersedia dengan Angka 23.\r\n\r\n- Cocok untuk gaya streetwear yang minimalis namun tetap berkelas.\r\n\r\n3. Statement / Gold Edition (Kuning Emas):\r\n\r\n- Warna Kuning Emas yang cerah, merupakan salah satu identitas utama Lakers.\r\n\r\n- Tersedia dengan Angka 15.\r\n\r\n- Warna yang paling bersemangat dan berani.\r\n\r\n4. City Edition (Lake Show / Ungu-Abu):\r\n\r\n- Desain ombre unik dari Abu-abu gelap ke Ungu, dengan tulisan Lake Show di dada.\r\n\r\n- Edisi spesial ini tersedia dengan Angka 3.\r\n\r\n- Wajib dimiliki bagi kolektor yang mencari desain yang tidak biasa.	1800000.000000000000000000000000000000	18	SKU-1765207227381	Olahraga	{files-1765207227374-783787284.jpg,files-1765207227375-555902375.jpeg,files-1765207227375-41583574.webp,files-1765207227376-290665961.webp}	2025-12-08 15:20:27.382	S\r\nM\r\nL\r\nXL	2
24	KOLEKSI JERSEY BASKET CHARLOTTE HORNETS	Setiap jersey dalam koleksi ini dirancang untuk kenyamanan dan gaya maksimal. Menggunakan material Dri-FIT yang ringan, berpori, dan cepat kering, jersey ini memastikan Anda tetap sejuk, baik saat beraksi di lapangan maupun saat hangout santai.\r\n\r\n- Official Look: Terdapat logo Jumpman (Jordan Brand) yang menandakan kualitas dan gaya premium.\r\n\r\n- Desain Unik: Semua jersey menampilkan detail pinstripes atau pola samping yang khas dan ikonik.\r\n\r\n- Aksen Warna Vibrant: Perpaduan warna Teal, Ungu, dan Oranye yang berani siap membuat Anda tampil menonjol.\r\n\r\nPilihan warna dan edisi eksklusif:\r\n\r\n1. Icon Edition (Ungu Tua / Statement):\r\n\r\n- Warna dasar Ungu Tua yang gelap dan elegan, dengan tulisan "HORNETS" dan aksen Teal yang tegas.\r\n\r\n- Pilihan paling klasik dan kuat untuk menunjukkan identitas tim.\r\n\r\n2. Association Edition (Teal / Biru Laut Klasik):\r\n\r\n- Warna Teal/Mint Green yang paling identik dengan Hornets.\r\n\r\n- Tersedia dalam model polos "HORNETS" bergaris.\r\n\r\n3. City Edition (BUY CITY):\r\n\r\n- Edisi spesial yang menonjolkan tulisan "BUY CITY" dan pinstripes vertikal.\r\n\r\n- Warna Teal dengan detail yang berbeda pada sisi samping.\r\n\r\n4. Edisi Khusus Oranye / Sunset:\r\n\r\n- Varian unik dan langka dengan warna dasar Oranye/Kuning senja.\r\n\r\n- Menampilkan tulisan "Charlotte" dengan gaya yang lebih kasual dan aesthetic.	1700000.000000000000000000000000000000	16	SKU-1765208660257	Olahraga	{files-1765208660250-594746571.jpg,files-1765208660253-631525928.jpg,files-1765208660253-936183314.jpeg,files-1765208660253-927749829.jpg}	2025-12-08 15:44:20.258	M\r\nL\r\nXL\r\nXXL	2
25	Koleksi Jersey Memphis Grizzlies - Throwback & Modern Power	Koleksi jersey Memphis Grizzlies Anda adalah perpaduan sempurna antara nostalgia Vancouver Throwback dan energi modern era Ja Morant. Kami menghadirkan semua edisi paling keren, siap untuk koleksi atau streetwear harian Anda.\r\n\r\nFITUR UNIVERSAL: JORDAN/NIKE PREMIUM QUALITY\r\n\r\nSetiap jersey dibuat dengan material ringan, cepat kering, dan mesh berpori, memastikan kenyamanan saat Anda bergerak. Desain dan patch dibuat presisi, mereplikasi standar Swingman dari Nike atau Jordan Brand.\r\n\r\nVarian warna yang ditawarkan:\r\n\r\n1. Throwback Vancouver (Teal & White)\r\n\r\n- Teal Throwback: Warna Biru Tosca/Teal yang pekat, dengan tulisan Vancouver Grizzlies dan angka 12.\r\n\r\n- White Throwback: Warna dasar Putih, dengan tulisan Vancouver Grizzlies dan trim etnik di bahu.\r\n\r\n2. Icon Edition (Sky Blue)\r\n\r\n- Sky Blue Modern: Warna Biru Muda Langit (Sky Blue) dengan tulisan MEMPHIS GRIZZLIES gelap dan aksen pola di bagian leher.\r\n\r\n3. Statement/City Edition (Black Barcode)\r\n\r\n- Hitam Statement: Warna Hitam pekat yang agresif, menampilkan desain unik dengan grafis barcode putih di dada dan angka 12 emas.	1700000.000000000000000000000000000000	13	SKU-1765209004832	Olahraga	{files-1765209004826-795205210.jpg,files-1765209004826-572718704.jpg,files-1765209004828-136069952.webp,files-1765209004829-596730609.webp}	2025-12-08 15:50:04.833	S\r\nM\r\nL\r\nXL	2
26	Koleksi Jersey LA CLIPPERS - The spirit of LOS ANGELES	Koleksi jersey LA Clippers ini menghadirkan perpaduan desain klasik dan streetwear agresif dari Nike, siap untuk performa dan gaya terbaik.\r\n\r\nFITUR UNIVERSAL & KUALITAS PREMIUM\r\n\r\n- Setiap jersey menggunakan teknologi Nike Dri-FIT yang cepat kering dan berpori.\r\n\r\n- Kualitas cetakan dan patch dibuat presisi untuk tampilan profesional.\r\n\r\nVarian desain: \r\n\r\n1. Icon Edition (Royal Blue):\r\n\r\n- Warna dominan adalah Royal Blue atau Navy.\r\n\r\n- Detail trim di leher dan lengan berwarna Merah, Putih, dan Biru.\r\n\r\n2. Statement Edition (Hitam Harden):\r\n\r\n- Warna dasar Hitam Navy Pekat.\r\n\r\n- Tulisan "Clippers" menggunakan skrip Merah.\r\n\r\n3. City Edition (Light Blue/Clips):\r\n\r\n- Warna dasar Biru Muda Langit (Sky Blue) yang unik.\r\n\r\n- Menggunakan tulisan pendek "Clips" berwarna Hitam Bold.\r\n\r\n- Terdapat patch berwarna \r\n\r\n4. City/Statement Black (LA Script):\r\n\r\n- Warna Hitam Pekat dengan skrip bergaya Old English.\r\n\r\n- Tulisan besar "Los Angeles" berwarna Putih \r\n\r\n- Desain ini sangat mewakili urban culture Los Angeles.	1869000.000000000000000000000000000000	15	SKU-1765209671958	Olahraga	{files-1765209671950-786671335.jpg,files-1765209671950-148208076.jpg,files-1765209671952-589881835.jpg,files-1765209671953-606330414.webp,files-1765209671953-988604896.jpg}	2025-12-08 16:01:11.958	S\r\nM\r\nL\r\nXL	2
27	Koleksi Jersey BOSTON CELTICS	Semua jersey dari koleksi ini menggunakan teknologi performa dari Nike dan Jordan Brand, menjamin material ringan, mesh berpori, dan cepat kering. Kualitas cetakan angka dan patch dibuat presisi, cocok untuk performa maupun koleksi.\r\n\r\nVarian desain:\r\n\r\n1. Association Edition (Putih Klasik):\r\n\r\n- Warna dasar Putih bersih.\r\n\r\n- Tulisan "CELTICS" Hijau klasik.\r\n\r\n- Jersey yang wajib dimiliki untuk tampilan tradisional.\r\n\r\n2. Icon Edition (Hijau Klasik):\r\n\r\n- Warna dasar Hijau Tua Klasik.\r\n\r\n- Menampilkan tulisan "BOSTON" putih yang kuat di dada.\r\n\r\n3. Statement/City Edition (Black/Green Neon):\r\n\r\n- Edisi modern dengan warna dasar Hitam/Abu-abu Gelap.\r\n\r\n- Detail teks dan trim berwarna Hijau Neon yang sangat mencolok.\r\n\r\n- Edisi yang sempurna untuk gaya streetwear yang agresif.\r\n\r\n4. Edisi Spesial (Dark Gray/Jumpman):\r\n\r\n- Varian gelap lainnya dengan font dan trim yang sedikit berbeda.\r\n\r\n- Menampilkan logo Jumpman.	1800000.000000000000000000000000000000	18	SKU-1765210050065	Olahraga	{files-1765210050055-269468443.webp,files-1765210050055-860047269.webp,files-1765210050058-909024053.jpg,files-1765210050060-720113701.webp}	2025-12-08 16:07:30.065	M\r\nL\r\nXL	2
28	NIKE KOBE 8	Ini bukan sekadar sepatu, ini adalah piece of history yang merayakan warisan sang legenda, Kobe Bryant. Nike Kobe 8 dikenal karena desainnya yang revolusioner, ringan, dan performa yang eksplosif. Colorway ini adalah statement yang tak tertandingi di lapangan maupun di luar lapangan.\r\n\r\nDesain dan Performa:\r\n\r\n- Desain Mismatched/What The: Sepatu ini menampilkan colorway yang sangat berani dan kompleks, dengan warna yang mismatched antara sepatu kiri (merah, oranye, hijau) dan sepatu kanan (biru, ungu, teal). Ini adalah desain yang sangat dicari oleh kolektor.\r\n\r\n- Low-Cut Speed: Didesain dengan profil low-cut khas Kobe yang memberikan kebebasan bergerak dan feel lapangan yang optimal, cocok untuk pemain yang mengutamakan kecepatan dan kelincahan.\r\n\r\n- Lightweight Construction: Material mesh engineered yang super ringan memberikan sirkulasi udara maksimal tanpa mengorbankan dukungan kaki.\r\n\r\n- Aesthetic Collector: Kombinasi warna yang mencolok dengan swoosh Merah yang kontras, menjadikannya grail item bagi sneakerhead dan penggemar basket.	10000000.000000000000000000000000000000	3	SKU-1765210287673	Olahraga	{files-1765210287670-918496339.jpg}	2025-12-08 16:11:27.674	42 cm\r\n43 cm\r\n44 cm\r\n45 cm	2
29	NEW BALANCE KAWHI 4	Rasakan lockdown dan responsivitas terbaik di lapangan dengan New Balance Kawhi 4. Dirancang khusus untuk gaya bermain Kawhi Leonard yang eksplosif dan stabil, sepatu ini memadukan performa tinggi dengan colorway yang berani dan energik.\r\n\r\nDesain dan Teknologi:\r\n\r\n- Ultimate Lockdown: Sepatu ini memiliki desain mid-cut yang ramping, memberikan stabilitas superior di pergelangan kaki tanpa membatasi gerakan.\r\n\r\n- Responsif: Dilengkapi bantalan yang memberikan energy return optimal untuk setiap lompatan dan drive cepat ke ring.\r\n\r\n- Lightweight Build: Material yang ringan memastikan kecepatan dan kelincahan Anda tetap terjaga sepanjang empat kuarter.\r\n\r\n- Bold Colorway: Warna dasar Fuchsia/Magenta yang sangat mencolok, dengan aksen Kuning Neon di midsole dan heel tab. Desain yang membuat Anda menjadi pusat perhatian di lapangan.	2800000.000000000000000000000000000000	8	SKU-1765210394358	Olahraga	{files-1765210394353-489160678.webp}	2025-12-08 16:13:14.359	43 cm\r\n43.5 cm\r\n44 cm	2
30	AIR JORDAN TATUM 1	Rasakan kecepatan dan support tanpa beban dengan Air Jordan Tatum 1. Dirancang khusus untuk Jayson Tatum, sepatu ini menggabungkan desain minimalis dengan cushioning responsif, menjadikannya salah satu sepatu basket signature paling ringan dari Jordan Brand.\r\n\r\nDesain dan Teknologi:\r\n\r\n- Ultra-Lightweight: Sepatu ini didesain dengan cut-out busa yang besar pada midsole dan forefoot untuk mengurangi berat, memastikan Anda tetap cepat di lapangan.\r\n\r\n- Support Minimalis: Meskipun ringan, ia menawarkan dukungan yang kuat berkat frame TPU yang terintegrasi di bagian samping, menjaga kaki tetap stabil saat bergerak lateral.\r\n\r\n- Responsif: Bantalan yang strategis memberikan energy return yang tinggi untuk setiap loncatan.\r\n\r\n- Colorway Ikonik: Varian warna yang sangat eye-catching memadukan warna Teal/Biru Muda pada toebox, Pink/Ungu di bagian samping, dan aksen Neon Yellow. Gaya ini mencerminkan kepribadian stylish Jayson Tatum di dalam dan luar lapangan.\r\n\r\n- Jumpman Signature: Logo Jumpman ikonis terpampang di heel tab.	2500000.000000000000000000000000000000	10	SKU-1765210516036	Olahraga	{files-1765210516033-139822925.webp}	2025-12-08 16:15:16.036	43 cm\r\n45 cm	2
31	SONY 55 INCH SMART 4K LED TV	Tingkatkan ruang keluarga Anda dengan Sony 55 Inch 4K Smart TV. Dengan ukuran layar yang lega dan teknologi pemrosesan gambar khas Sony, TV ini menghadirkan setiap adegan dengan detail yang menakjubkan dan warna yang hidup.\r\n\r\nKualitas gambar dan fitur smart: \r\n\r\n- 4K Ultra HD: Nikmati resolusi empat kali lipat dari Full HD, menampilkan detail yang luar biasa.\r\n\r\n- Vivid Color Engine: Didukung oleh teknologi pemrosesan warna khas Sony (seperti X-Reality Pro atau Triluminos), warna yang dihasilkan sangat kaya dan realistis.\r\n\r\n- Smart TV Platform: Berjalan di sistem operasi Google TV/Android TV (asumsi model modern), memberikan akses mudah ke Netflix, YouTube, Disney+, dan ribuan aplikasi lainnya.\r\n\r\n- HDR Support: Menghadirkan kontras yang lebih luas antara area paling terang dan paling gelap, membuat gambar semakin mendalam.\r\n\r\nDesain dan Konektivitas\r\n\r\n- Slim Bezel Design: Bingkai tipis yang minimalis, membuat tampilan layar mendominasi ruangan.\r\n\r\n- Kaki Penopang Ramping: Kaki TV yang didesain elegan, cocok diletakkan di atas meja atau digantung di dinding.\r\n\r\n- Port Lengkap: Dilengkapi dengan port HDMI (untuk konsol game/decoder) dan USB (untuk media player).	10000000.000000000000000000000000000000	5	SKU-1765210662041	Elektronik	{files-1765210662038-171948248.jpg}	2025-12-08 16:17:42.042	\N	2
32	ASUS ROG (REPUBLIC OF GAMERS) GAMING LAPTOP	Rasakan dominasi gaming dengan ASUS ROG yang legendaris. Laptop ini dirancang khusus untuk gamer kompetitif dan kreator yang menuntut performa tanpa kompromi. Dengan desain yang agresif dan hardware kelas atas, ROG siap membawa Anda meraih kemenangan.\r\n\r\nFitur utama dan Spesifikasi Dominan\r\n\r\n- Performa Ekstrem: Ditenagai oleh prosesor terbaru (Intel Core i Generasi Terbaru atau AMD Ryzen Generasi Terbaru) dan kartu grafis NVIDIA GeForce RTX Series, laptop ini menjamin frame rate tinggi dan kemampuan ray tracing yang realistis.\r\n\r\n- Layar High Refresh Rate: Nikmati pengalaman visual super mulus. Layar Gaming ROG hadir dengan refresh rate minimal 120Hz, 144Hz, atau bahkan 240Hz, dengan waktu respons cepat (tipikal 3ms), menghilangkan tearing dan stuttering saat bermain game cepat.\r\n\r\n- Sistem Pendingin Canggih: Teknologi pendingin ROG (seperti Intelligent Cooling atau AAS) menjaga suhu CPU dan GPU tetap optimal, memungkinkan sesi gaming marathon tanpa throttling performa.\r\n\r\n- Aura RGB Aesthetics: Tampil beda dengan keyboard RGB Backlit yang dapat disesuaikan dan logo ikonik ROG Eye yang menyala di bagian lid.\r\n\r\n- Durabilitas Premium: Chassis kokoh dengan desain futuristik berwarna Hitam pekat, dilengkapi aksen tegas yang khas gamer profesional.	28000000.000000000000000000000000000000	5	SKU-1765210891910	Elektronik	{files-1765210891907-358156124.jpeg}	2025-12-08 16:21:31.911	\N	2
33	APPLE IPHONE 11 128GB	iPhone 11 adalah perpaduan sempurna antara performa tangguh, sistem kamera yang fantastis, dan desain yang playful. Ditenagai oleh Chip A13 Bionic, ponsel ini masih sangat mumpuni untuk gaming berat dan multitasking di tahun ini.\r\n\r\nFitur utama:\r\n\r\n- Chip A13 Bionic: Performa cepat dan efisien, menjamin kelancaran update iOS terbaru dan aplikasi berat.\r\n\r\n- Dual Kamera 12MP: Kamera Wide dan Ultra Wide memungkinkan Anda mengambil gambar sudut pandang yang sangat luas dan foto dengan kualitas profesional.\r\n\r\n- Night Mode: Ambil foto yang cerah dan detail bahkan dalam kondisi minim cahaya, sebuah fitur unggulan di kelasnya.\r\n\r\n- Liquid Retina Display: Layar LCD 6.1 inci yang cerah dan tajam.\r\n\r\n- Face ID: Teknologi keamanan wajah tercepat dan paling aman dari Apple.\r\n\r\nVarian warna:\r\n\r\n- Tersedia dalam 6 Warna Ikonik: Purple (Ungu), Green (Hijau), Yellow (Kuning), White (Putih), Black (Hitam), dan (PRODUCT)RED (Merah).	6500000.000000000000000000000000000000	7	SKU-1765211060329	Elektronik	{files-1765211060315-317913349.jpg}	2025-12-08 16:24:20.33	\N	2
34	TWS Earbuds	Nikmati kebebasan mendengarkan musik dan menerima panggilan tanpa kabel yang mengganggu. TWS Earbuds ini menghadirkan perpaduan sempurna antara desain ergonomis yang elegan dan kualitas audio yang jernih, menjadikannya teman ideal untuk aktivitas sehari-hari Anda.\r\n\r\nFitur dan teknologi yang ditawarkan:\r\n\r\n- Desain Ergonomis: Bentuk half-in-ear dengan stem (tangkai) yang nyaman dipakai dalam waktu lama dan tidak mudah jatuh saat beraktivitas.\r\n\r\n- Koneksi Stabil: Menggunakan koneksi Bluetooth (asumsi V5.0 atau lebih tinggi) untuk transmisi audio yang cepat dan stabil.\r\n\r\n- Charging Case Kompak: Dilengkapi charging case bergaya minimalis yang berfungsi ganda sebagai power bank portabel untuk pengisian daya cepat.\r\n\r\n- Panggilan Jernih: Dilengkapi mikrofon untuk komunikasi yang jelas saat melakukan panggilan.\r\n\r\n- Kontrol Sentuh: (Asumsi fitur standar) Kontrol sentuh pada earbuds untuk memutar/menghentikan musik, melewati lagu, atau menjawab panggilan.\r\n\r\n\r\nTersedia dalam dua pilihan warna klasik yang sleek dan mudah disesuaikan dengan gaya Anda:\r\n\r\n- Black Glossy: Warna Hitam mengilap yang elegan.\r\n\r\n- White Glossy: Warna Putih bersih yang modern.	250000.000000000000000000000000000000	13	SKU-1765284973526	Elektronik	{files-1765284973516-594047445.jpg,files-1765284973518-419414220.jpg}	2025-12-09 12:56:13.527	\N	1
35	Rautan Pensil Segala Warna	Rautan Pensil Joyko adalah solusi wajib untuk semua kebutuhan meraut pensil di sekolah, kantor, atau studio Anda. Dirancang untuk kenyamanan maksimal, rautan ini menghasilkan ujung pensil yang tajam dan presisi tanpa merusak kayu pensil.\r\n\r\nKeunggulan:\r\n\r\n- Mekanisme Putar: Dilengkapi tuas putar (crank) yang besar, meraut pensil menjadi lebih cepat dan mudah tanpa perlu banyak tenaga.\r\n\r\n- Wadah Kapasitas Besar: Dilengkapi wadah transparan (atau warna solid) yang besar, sehingga Anda tidak perlu sering-sering membuang serutan.\r\n\r\n- Hasil Tajam Presisi: Mata pisau berkualitas Joyko yang tajam dan tahan lama, menghasilkan ujung pensil yang runcing sempurna.\r\n\r\n- Pilihan Warna: Biasanya tersedia dalam warna Biru, Merah, atau Hijau	20000.000000000000000000000000000000	20	SKU-1765285268164	Perlengkapan Belajar	{files-1765285268161-876458654.jpg}	2025-12-09 13:01:08.165	\N	2
36	Pensil Warna Faber Castell	Tingkatkan kualitas karya seni dan tugas sekolah Anda dengan Pensil Warna Faber-Castell Colour Grip Isi 24. Merek yang terpercaya sejak tahun 1761 ini menjamin kualitas warna yang halus, cerah, dan ergonomi yang nyaman untuk digunakan berjam-jam.\r\n\r\nKeunggulan barang ini:\r\n\r\n- Ergonomic Grip Dots: Pensil dilengkapi dengan titik-titik pegangan yang dipatenkan, memastikan genggaman yang tidak licin dan mengurangi kelelahan tangan, sangat ideal untuk anak-anak dan seniman.\r\n\r\n- Smooth 'Rich Colour': Pigmen warna yang sangat kaya dan halus, mudah dibaurkan (blending), memberikan hasil yang cerah dan intens pada setiap goresan.\r\n\r\n- Isi 24 Warna: Koleksi lengkap 24 warna yang cukup untuk berbagai proyek, coloring, dan menggambar detail.\r\n\r\n- Kualitas Jerman: Dikenal dengan kualitas kayu dan timah pensil yang kuat, tidak mudah patah saat diraut.\r\n\r\n- Kemasan Praktis: Dikemas dalam kotak karton yang kokoh dengan laci geser (slide-out drawer) atau hang tab yang mudah disimpan.	120000.000000000000000000000000000000	15	SKU-1765285431231	Perlengkapan Belajar	{files-1765285431226-79780891.jpg}	2025-12-09 13:03:51.232	\N	2
37	Stabilo Swing Cool highlighter  Isi 14	Stabilo Swing Cool adalah highlighter wajib bagi pelajar, mahasiswa, dan profesional. Dirancang dengan desain pipih yang stylish dan mudah dibawa, highlighter ini hadir dalam spektrum warna yang luas, termasuk shade Neon dan Pastel/Cool yang sangat populer.\r\n\r\nKeunggulan dan kualitas:\r\n\r\n- Desain Swing Cool: Bentuk badan pen yang pipih dan ramping, sangat nyaman digenggam dan mudah disimpan dalam saku atau pencil case tanpa memakan banyak tempat.\r\n\r\n- Anti-Dry-Out Technology: Teknologi khas Stabilo yang memungkinkan pen dibiarkan terbuka tanpa tutup selama berjam-jam tanpa tinta mengering.\r\n\r\n- Warna Lengkap: Tersedia dalam banyak pilihan, mulai dari warna Neon yang terang untuk penandaan penting, hingga warna Pastel yang lembut untuk note-taking estetik dan Bullet Journaling (Bujo).\r\n\r\n- Tip Presisi: Ujung mata pen yang miring (chisel tip) memungkinkan Anda membuat garis tebal (highlight) atau garis tipis (underline) dengan presisi.\r\n\r\n- Kualitas Jerman: Merek Stabilo dikenal secara global untuk kualitas tinta yang tahan lama dan tidak mudah bleeding (tembus) ke halaman belakang.	150000.000000000000000000000000000000	10	SKU-1765285615935	Perlengkapan Belajar	{files-1765285615932-92398749.webp}	2025-12-09 13:06:55.936	\N	2
38	Post-it® Brand Notes Cube Isi 400	Jangan biarkan ide atau catatan penting Anda terlewat! Post-it® Notes Cube adalah solusi sticky notes premium dari 3M yang menghadirkan kertas pengingat dalam format kubus yang praktis dan penuh warna. Ideal untuk brainstorming, penandaan buku, atau catatan mendadak di meja kerja.\r\n\r\nKualitas:\r\n\r\n- Format Kubus (Cube): Menyediakan tumpukan kertas memo yang tebal dan mudah dijangkau, cocok diletakkan di meja kantor atau belajar.\r\n\r\n- Kuantitas Besar: Setiap kubus berisi 400 lembar, menjamin ketersediaan kertas pengingat untuk jangka waktu lama.\r\n\r\n- Ukuran Standar: Ukuran 3 in x 3 in (76 mm x 76 mm), ukuran yang sempurna untuk menulis pesan ringkas, daftar tugas (to-do lists), atau penanda halaman.\r\n\r\n- Warna Cerah: Tersedia dalam campuran warna-warna vibrant dan Eye-Catching (terlihat: Oranye, Pink, Biru), memastikan catatan Anda mudah terlihat dan tidak akan terabaikan.\r\n\r\n- Daya Rekat Terpercaya: Kualitas lem Post-it Brand yang terjamin, dapat menempel kuat namun mudah dilepas tanpa meninggalkan residu.	55000.000000000000000000000000000000	15	SKU-1765285865474	Perlengkapan Belajar	{files-1765285865468-885935411.jpg}	2025-12-09 13:11:05.475	\N	2
39	Refill Tinta Gel Zebra Sarasa JF-0.5mm	Pastikan pengalaman menulis Anda tetap halus tanpa henti dengan Refill Tinta Gel Zebra Sarasa JF-0.5mm. Dikenal sebagai salah satu tinta gel terbaik di dunia, refill ini menghadirkan goresan yang sangat lancar, tinta yang pekat, dan hasil tulisan yang cepat kering.\r\n\r\nKeunggulan produk:\r\n\r\n- Smooth Gel Ink: Menggunakan tinta gel berbasis air yang memungkinkan tulisan mengalir dengan sangat lancar dan tanpa skip.\r\n\r\n- Ukuran Tip Presisi: Tip 0.5 mm ideal untuk tulisan yang rapi, note-taking detail, dan membuat outline yang jelas.\r\n\r\n- Tinta Cepat Kering & Tahan Air: Tinta gel yang cepat kering, meminimalkan risiko coretan (smudge). Tahan air (water-resistant) untuk tulisan yang lebih awet.\r\n\r\n- Kompatibilitas: Refill ini dirancang khusus untuk berbagai pena Zebra Sarasa, termasuk seri Sarasa Clip dan model lain yang menggunakan kode JF-0.5.\r\n\r\n- Isi Banyak: Tersedia dalam kemasan kotak yang berisi 10 batang refill, lebih hemat dan siap sedia untuk jangka panjang.\r\n\r\n- Warna: Hitam (Black Ink).	45000.000000000000000000000000000000	12	SKU-1765286174732	Perlengkapan Belajar	{files-1765286174724-163068755.jpg}	2025-12-09 13:16:14.733	\N	2
40	Smartwatch	Smartwatch ini adalah pendamping ideal Anda untuk gaya hidup sehat dan terkoneksi. Dengan desain yang ramping dan modern, ia tidak hanya menunjukkan waktu tetapi juga memantau aktivitas fisik Anda sepanjang hari.\r\n\r\nFitur dan teknologi yang ditawarkan:\r\n\r\n- Desain Kontemporer: Layar full touch screen berbentuk kotak dengan sudut membulat, dipadukan dengan tali silikon hitam yang nyaman dan sporty.\r\n\r\n- Pelacakan Aktivitas Komprehensif: Mampu mencatat langkah, jarak, kalori yang terbakar, dan durasi olahraga Anda. Layar menampilkan ringkasan data harian yang mudah dibaca.\r\n\r\n- Monitor Kesehatan: (Asumsi fitur standar) Dilengkapi sensor untuk memantau detak jantung (Heart Rate), kualitas tidur, dan status oksigen darah (SpO2).\r\n\r\n- Notifikasi Pintar: Terkoneksi dengan smartphone (kompatibel iOS & Android) untuk menampilkan notifikasi panggilan, pesan, dan media sosial langsung di pergelangan tangan Anda.\r\n\r\n- Baterai Tahan Lama: (Asumsi) Baterai yang kuat untuk penggunaan seharian penuh tanpa perlu sering diisi daya.\r\n\r\n- Pilihan Warna: Hitam elegan dengan tali silikon hitam.	1200000.000000000000000000000000000000	5	SKU-1765286393458	Elektronik	{files-1765286393451-225763076.jpg}	2025-12-09 13:19:53.459	\N	2
41	Mouse Pad Logitech	Tingkatkan akurasi dan kenyamanan penggunaan mouse Anda dengan Mouse Pad Logitech ini. Dibuat dengan permukaan kain yang halus, mouse pad ini adalah alas ideal untuk sensor mouse optik maupun laser, memastikan pergerakan mouse yang lancar dan presisi.\r\n\r\nFitur dan desain:\r\n\r\n- Permukaan Kain Halus: Material kain berkualitas memberikan gesekan rendah, memungkinkan mouse bergerak dengan cepat dan akurat, ideal untuk pekerjaan detail atau casual gaming.\r\n\r\n- Tepi Jahitan Kuat (Stitched Edges): Bagian pinggir mouse pad dijahit rapi, mencegah tepian kain mengelupas atau berjumbai, menjamin daya tahan produk yang lama.\r\n\r\n- Anti-Slip Base: (Asumsi fitur standar) Bagian bawah mouse pad terbuat dari karet anti-slip, menjaga mouse pad tetap stabil dan tidak bergeser saat digunakan.\r\n\r\n- Desain Minimalis: Warna Hitam Solid (Charcoal Black) dengan logo "logi" kecil yang elegan di sudut kanan bawah. Cocok untuk setup kantor atau rumah yang bersih.\r\n\r\n- Ukuran Standar: Ukuran yang pas (medium) untuk memberikan ruang gerak mouse yang cukup tanpa memakan terlalu banyak ruang meja.	200000.000000000000000000000000000000	10	SKU-1765286674279	Elektronik	{files-1765286674275-84660533.jpg}	2025-12-09 13:24:34.28	\N	2
42	RompiI Rajut Vest Cable Knit	Rompi rajut ini adalah statement piece yang wajib dimiliki untuk tampilan berlapis (layering) yang stylish dan rapi. Dengan motif cable knit yang klasik dan kerah V-Neck yang elegan, rompi ini cocok dipadukan dengan kemeja putih untuk gaya preppy atau kasual chic.\r\n\r\nKeunggulan produk ini:\r\n\r\n- Motif Cable Knit: Tekstur rajutan kepang (cable knit) yang tebal dan indah, memberikan dimensi dan kesan mewah pada tampilan Anda.\r\n\r\n- V-Neck Kontras: Garis leher V-Neck dengan trim warna kontras, ideal untuk memamerkan kerah kemeja atau turtleneck.\r\n\r\n- Bahan Nyaman: Dibuat dari bahan rajut (biasanya katun atau acrylic blend) yang tidak panas dan lembut di kulit, cocok untuk dipakai di ruangan ber-AC atau cuaca sejuk.\r\n\r\n- Fit Unisex: Desain yang cocok dan stylish untuk Pria maupun Wanita.\r\n\r\nTersedia dalam dua warna paling serbaguna yang mudah dipadukan dengan bawahan apa pun:\r\n\r\n- Navy Blue: Dasar Biru Tua dengan trim V-Neck Putih, memberikan look yang formal dan crisp.\r\n\r\n- Beige / Khaki: Dasar warna krem muda (Beige) dengan trim V-Neck Navy/Hitam, ideal untuk gaya santai dan earth tone yang hangat.	180000.000000000000000000000000000000	9	SKU-1765287955130	Fashion	{files-1765287955124-935115190.jpeg,files-1765287955124-880068673.jpeg}	2025-12-09 13:45:55.131	S\r\nM\r\nL\r\nXL	2
\.


--
-- Data for Name: Store; Type: TABLE DATA; Schema: public; Owner: jasmine
--

COPY public."Store" (id, name, slug, description, "logoUrl", "sellerId", "createdAt") FROM stdin;
1	Toko Absurd	toko-absurd-1	\N	\N	1	2025-12-07 02:34:05.284
2	Toko Hellboy	toko-hellboy-3	\N	\N	3	2025-12-08 14:53:23.044
\.


--
-- Data for Name: User; Type: TABLE DATA; Schema: public; Owner: jasmine
--

COPY public."User" (id, email, password, name, phone, role, "hashedRefreshToken", "createdAt") FROM stdin;
1	absurd@seller.com	$2b$10$wD1blCCJcNhwfTUw3O.0Ke5bZi/l4B4AuEAMvYeeDHIuArzUs84wq	Toko Absurd	081375290856	SELLER	$2b$10$DTkQvGxXl/sihLWxqp0xY.pWO/OJAZlAx3VrUEELsQIUJhRZiQnTu	2025-12-07 02:34:05.28
2	jia@cust.com	$2b$10$RivxjBDA8CJHimr3j4TfO.9tX9sem3CY22cUjeiWUS6iKXMrTX4hy	jia	081277356092	CUSTOMER	$2b$10$x6zWyKPC8GZbGSURJlH1Gujlvk/UV/ZldYWI5pfPqbMFqTYB1Vrfq	2025-12-07 02:35:33.993
3	hellboy@seller.com	$2b$10$po41GxT6GTb/2WhhtlWlMuOpvwP.Rbm/eSq4K0FjLIiCtuJAF5j5W			SELLER	$2b$10$RKVdq0c3SjbMgx5S4xAnC.UQoDhEoaoqW6F5doRzaY6pwXld9/oIe	2025-12-08 14:53:23.04
\.


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: jasmine
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
f735640c-fe28-49fb-b3dd-2831d7eefe5c	802615e200ba0cd792d8248b372f8af41455c5575e1c396930e447649be92288	2025-12-07 09:31:16.243853+07	20251204220044_init	\N	\N	2025-12-07 09:31:16.219664+07	1
a99b232d-2acc-4abb-a971-e77ee2b53a8a	727516213ffe5f87cef2b4571adb30541063fb695a641c0e2c4b1c853aecf805	2025-12-07 09:31:16.246846+07	20251205045752_make_product_seller_optional	\N	\N	2025-12-07 09:31:16.244407+07	1
85fa039d-6ac8-496e-9d05-a5a480564b3e	050a631b475e59b4763333223213299d8deffab0991fd232e072300055a8296c	2025-12-07 09:31:16.249068+07	20251205060110_make_product_seller_required	\N	\N	2025-12-07 09:31:16.247307+07	1
7bbb3c32-b3e0-426c-b5d1-ade97c1acaac	f956b67914068867920b4a83f0665fa1e5bcd96c54384ac3eeffb5a51581ff21	2025-12-07 09:31:16.253581+07	20251205060952_add_cascade_delete_fk	\N	\N	2025-12-07 09:31:16.249541+07	1
6325fa62-36ed-4d7a-8f06-2a838a397786	3c15f0ecc48aaa1d5bad42e4471e129358bd1c68c37349b9e3471ae88dfa3c76	2025-12-07 09:31:16.254838+07	20251205062436_add_size_chart	\N	\N	2025-12-07 09:31:16.254005+07	1
64c75e04-d5a1-4bd2-bbf3-5ba9e349a3ad	dcd28465f969a595430dc7fca3a2ab67239a36c2fb7f827d56d0f50dae297ece	2025-12-07 09:31:16.261658+07	20251205134008_y	\N	\N	2025-12-07 09:31:16.255232+07	1
75d51786-29e1-4117-86d6-9275def20a95	ebc6cfb17e957f60cf539ff8a9680f228c70f525781a9858e5c002a0f91ad672	2025-12-07 09:31:16.263138+07	20251205174953_add_note_to_cart_item	\N	\N	2025-12-07 09:31:16.262056+07	1
a875b13d-89df-4860-ad5b-eedd888e8190	54364660bfb9be431fe5ed841cc2066c9e4e2d4ad0518d0449f4b687e0864f5e	2025-12-07 09:31:16.265324+07	20251206063554_add_note_to_order_item	\N	\N	2025-12-07 09:31:16.263517+07	1
79627f3f-2d2b-43b2-8734-8a104ddef85c	ee11a756f62a31a31ddffc25be6a909e8cfae52e34824d0514617280a9f5d05a	2025-12-07 09:31:16.268762+07	20251206065507_add_email_notifications	\N	\N	2025-12-07 09:31:16.26567+07	1
f0c43589-daa1-46e6-90f3-84ce4e5991ca	29a94256c9e9b49178f847e6758f6f8aa9ade6c61c01c1414ec9c2c7b036e0f4	2025-12-07 09:31:16.270908+07	20251206105717_add_product_id_to_email_notification	\N	\N	2025-12-07 09:31:16.270328+07	1
8daf71ce-3375-4a6c-8b63-f8ec5451ae98	33fd4eaadd6442eb321e1170da1dfd7ff93e6cb6d4acbe507e7618e5616dc6ce	2025-12-07 09:31:16.273708+07	20251206123807_add_shipping_features	\N	\N	2025-12-07 09:31:16.272261+07	1
360de625-6b76-49a8-a4a3-4393b910f038	ad3858ba5911f411eae6ffb2fe089a23a47ace9b2eadf1b7e150f751c862e30d	2025-12-07 09:31:16.276429+07	20251206202229_remove_unused_shipping_fields	\N	\N	2025-12-07 09:31:16.274619+07	1
\.


--
-- Name: CartItem_id_seq; Type: SEQUENCE SET; Schema: public; Owner: jasmine
--

SELECT pg_catalog.setval('public."CartItem_id_seq"', 1, true);


--
-- Name: Cart_id_seq; Type: SEQUENCE SET; Schema: public; Owner: jasmine
--

SELECT pg_catalog.setval('public."Cart_id_seq"', 1, true);


--
-- Name: EmailNotification_id_seq; Type: SEQUENCE SET; Schema: public; Owner: jasmine
--

SELECT pg_catalog.setval('public."EmailNotification_id_seq"', 1, false);


--
-- Name: OrderItem_id_seq; Type: SEQUENCE SET; Schema: public; Owner: jasmine
--

SELECT pg_catalog.setval('public."OrderItem_id_seq"', 1, false);


--
-- Name: Order_id_seq; Type: SEQUENCE SET; Schema: public; Owner: jasmine
--

SELECT pg_catalog.setval('public."Order_id_seq"', 1, false);


--
-- Name: Product_id_seq; Type: SEQUENCE SET; Schema: public; Owner: jasmine
--

SELECT pg_catalog.setval('public."Product_id_seq"', 42, true);


--
-- Name: Store_id_seq; Type: SEQUENCE SET; Schema: public; Owner: jasmine
--

SELECT pg_catalog.setval('public."Store_id_seq"', 2, true);


--
-- Name: User_id_seq; Type: SEQUENCE SET; Schema: public; Owner: jasmine
--

SELECT pg_catalog.setval('public."User_id_seq"', 3, true);


--
-- Name: CartItem CartItem_pkey; Type: CONSTRAINT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."CartItem"
    ADD CONSTRAINT "CartItem_pkey" PRIMARY KEY (id);


--
-- Name: Cart Cart_pkey; Type: CONSTRAINT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."Cart"
    ADD CONSTRAINT "Cart_pkey" PRIMARY KEY (id);


--
-- Name: EmailNotification EmailNotification_pkey; Type: CONSTRAINT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."EmailNotification"
    ADD CONSTRAINT "EmailNotification_pkey" PRIMARY KEY (id);


--
-- Name: OrderItem OrderItem_pkey; Type: CONSTRAINT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."OrderItem"
    ADD CONSTRAINT "OrderItem_pkey" PRIMARY KEY (id);


--
-- Name: Order Order_pkey; Type: CONSTRAINT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."Order"
    ADD CONSTRAINT "Order_pkey" PRIMARY KEY (id);


--
-- Name: Product Product_pkey; Type: CONSTRAINT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."Product"
    ADD CONSTRAINT "Product_pkey" PRIMARY KEY (id);


--
-- Name: Store Store_pkey; Type: CONSTRAINT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."Store"
    ADD CONSTRAINT "Store_pkey" PRIMARY KEY (id);


--
-- Name: User User_pkey; Type: CONSTRAINT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."User"
    ADD CONSTRAINT "User_pkey" PRIMARY KEY (id);


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: Cart_userId_key; Type: INDEX; Schema: public; Owner: jasmine
--

CREATE UNIQUE INDEX "Cart_userId_key" ON public."Cart" USING btree ("userId");


--
-- Name: Product_sku_key; Type: INDEX; Schema: public; Owner: jasmine
--

CREATE UNIQUE INDEX "Product_sku_key" ON public."Product" USING btree (sku);


--
-- Name: Store_name_key; Type: INDEX; Schema: public; Owner: jasmine
--

CREATE UNIQUE INDEX "Store_name_key" ON public."Store" USING btree (name);


--
-- Name: Store_sellerId_key; Type: INDEX; Schema: public; Owner: jasmine
--

CREATE UNIQUE INDEX "Store_sellerId_key" ON public."Store" USING btree ("sellerId");


--
-- Name: Store_slug_key; Type: INDEX; Schema: public; Owner: jasmine
--

CREATE UNIQUE INDEX "Store_slug_key" ON public."Store" USING btree (slug);


--
-- Name: User_email_key; Type: INDEX; Schema: public; Owner: jasmine
--

CREATE UNIQUE INDEX "User_email_key" ON public."User" USING btree (email);


--
-- Name: CartItem CartItem_cartId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."CartItem"
    ADD CONSTRAINT "CartItem_cartId_fkey" FOREIGN KEY ("cartId") REFERENCES public."Cart"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: CartItem CartItem_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."CartItem"
    ADD CONSTRAINT "CartItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES public."Product"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Cart Cart_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."Cart"
    ADD CONSTRAINT "Cart_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: EmailNotification EmailNotification_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."EmailNotification"
    ADD CONSTRAINT "EmailNotification_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: OrderItem OrderItem_orderId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."OrderItem"
    ADD CONSTRAINT "OrderItem_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES public."Order"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: OrderItem OrderItem_productId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."OrderItem"
    ADD CONSTRAINT "OrderItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES public."Product"(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: Order Order_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."Order"
    ADD CONSTRAINT "Order_userId_fkey" FOREIGN KEY ("userId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: Product Product_storeId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."Product"
    ADD CONSTRAINT "Product_storeId_fkey" FOREIGN KEY ("storeId") REFERENCES public."Store"(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: Store Store_sellerId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: jasmine
--

ALTER TABLE ONLY public."Store"
    ADD CONSTRAINT "Store_sellerId_fkey" FOREIGN KEY ("sellerId") REFERENCES public."User"(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- PostgreSQL database dump complete
--

\unrestrict RkxFxBhWN37BNdDBRdJa6TLiHgrJGvDna5B9oMeKuMgtbhguJ8LpTiUKtqGL0J0

