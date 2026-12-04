--
-- PostgreSQL database dump
--

\restrict EvL8IM98MQY8frDgd3McgcKlDk8xGRjTvCkyqHjuSw3oU4dw741f8Tk4XJzvXkr

-- Dumped from database version 17.12
-- Dumped by pg_dump version 19.0

-- Started on 2026-12-04 17:05:30

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 226 (class 1259 OID 16443)
-- Name: audits_log; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.audits_log (
    log_id integer NOT NULL,
    user_id integer,
    log_detail text NOT NULL,
    log_create timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- TOC entry 225 (class 1259 OID 16442)
-- Name: audits_log_log_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.audits_log ALTER COLUMN log_id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.audits_log_log_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 220 (class 1259 OID 16406)
-- Name: category; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.category (
    category_id integer NOT NULL,
    category_name character varying(120) NOT NULL,
    category_create character varying(100),
    category_status character varying(50)
);


--
-- TOC entry 219 (class 1259 OID 16405)
-- Name: category_category_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.category ALTER COLUMN category_id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.category_category_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 224 (class 1259 OID 16419)
-- Name: job; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.job (
    job_id integer NOT NULL,
    category_id integer NOT NULL,
    type_job_id integer NOT NULL,
    user_id integer NOT NULL,
    job_create timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    job_name character varying(200) NOT NULL,
    job_detail text,
    job_price integer,
    job_limit_days integer
);


--
-- TOC entry 223 (class 1259 OID 16418)
-- Name: job_job_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.job ALTER COLUMN job_id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.job_job_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 222 (class 1259 OID 16412)
-- Name: type_job; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.type_job (
    type_job_id integer NOT NULL,
    type_job_name character varying(120) NOT NULL,
    type_create timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    type_status character varying(50)
);


--
-- TOC entry 221 (class 1259 OID 16411)
-- Name: type_job_type_job_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.type_job ALTER COLUMN type_job_id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.type_job_type_job_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 218 (class 1259 OID 16391)
-- Name: users; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.users (
    user_id integer NOT NULL,
    username character varying(100) NOT NULL,
    password character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    avatar_name character varying(255),
    phone character varying(30),
    role character varying(50) DEFAULT USER,
    create_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    user_status character varying(50)
);


--
-- TOC entry 217 (class 1259 OID 16390)
-- Name: users_user_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.users ALTER COLUMN user_id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.users_user_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 3507 (class 0 OID 16443)
-- Dependencies: 226
-- Data for Name: audits_log; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- TOC entry 3501 (class 0 OID 16406)
-- Dependencies: 220
-- Data for Name: category; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- TOC entry 3505 (class 0 OID 16419)
-- Dependencies: 224
-- Data for Name: job; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- TOC entry 3503 (class 0 OID 16412)
-- Dependencies: 222
-- Data for Name: type_job; Type: TABLE DATA; Schema: public; Owner: -
--



--
-- TOC entry 3499 (class 0 OID 16391)
-- Dependencies: 218
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.users OVERRIDING SYSTEM VALUE VALUES (1, 'poon_dev01', '$2b$10$NJ0Fst8aRYuCxo0ZRrhuIehmmuxqw.MNiC/lgEP5TXyrVTadVN3jm', 'poon.dev01@example.com', 'avatar_poon.png', '0812345678', 'devuser', '2026-12-04 10:45:30.985109+07', NULL);


--
-- TOC entry 3513 (class 0 OID 0)
-- Dependencies: 225
-- Name: audits_log_log_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.audits_log_log_id_seq', 1, false);


--
-- TOC entry 3514 (class 0 OID 0)
-- Dependencies: 219
-- Name: category_category_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.category_category_id_seq', 1, false);


--
-- TOC entry 3515 (class 0 OID 0)
-- Dependencies: 223
-- Name: job_job_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.job_job_id_seq', 1, false);


--
-- TOC entry 3516 (class 0 OID 0)
-- Dependencies: 221
-- Name: type_job_type_job_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.type_job_type_job_id_seq', 1, false);


--
-- TOC entry 3517 (class 0 OID 0)
-- Dependencies: 217
-- Name: users_user_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.users_user_id_seq', 1, true);


--
-- TOC entry 3348 (class 2606 OID 16450)
-- Name: audits_log audits_log_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.audits_log
    ADD CONSTRAINT audits_log_pkey PRIMARY KEY (log_id);


--
-- TOC entry 3342 (class 2606 OID 16410)
-- Name: category category_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.category
    ADD CONSTRAINT category_pkey PRIMARY KEY (category_id);


--
-- TOC entry 3346 (class 2606 OID 16426)
-- Name: job job_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.job
    ADD CONSTRAINT job_pkey PRIMARY KEY (job_id);


--
-- TOC entry 3344 (class 2606 OID 16417)
-- Name: type_job type_job_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.type_job
    ADD CONSTRAINT type_job_pkey PRIMARY KEY (type_job_id);


--
-- TOC entry 3334 (class 2606 OID 16404)
-- Name: users users_avatar_name_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_avatar_name_key UNIQUE (avatar_name);


--
-- TOC entry 3336 (class 2606 OID 16402)
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- TOC entry 3338 (class 2606 OID 16398)
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (user_id);


--
-- TOC entry 3340 (class 2606 OID 16400)
-- Name: users users_username_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_username_key UNIQUE (username);


--
-- TOC entry 3352 (class 2606 OID 16451)
-- Name: audits_log fk_audits_log_user; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.audits_log
    ADD CONSTRAINT fk_audits_log_user FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON DELETE SET NULL;


--
-- TOC entry 3349 (class 2606 OID 16427)
-- Name: job fk_job_category; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.job
    ADD CONSTRAINT fk_job_category FOREIGN KEY (category_id) REFERENCES public.category(category_id);


--
-- TOC entry 3350 (class 2606 OID 16432)
-- Name: job fk_job_type_job; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.job
    ADD CONSTRAINT fk_job_type_job FOREIGN KEY (type_job_id) REFERENCES public.type_job(type_job_id);


--
-- TOC entry 3351 (class 2606 OID 16437)
-- Name: job fk_job_user; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.job
    ADD CONSTRAINT fk_job_user FOREIGN KEY (user_id) REFERENCES public.users(user_id);


-- Completed on 2026-12-04 17:05:30

--
-- PostgreSQL database dump complete
--

\unrestrict EvL8IM98MQY8frDgd3McgcKlDk8xGRjTvCkyqHjuSw3oU4dw741f8Tk4XJzvXkr

