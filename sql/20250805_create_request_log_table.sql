-- public.request_log definition

-- Drop table

-- DROP TABLE request_log;

CREATE TABLE request_log (
                             id int8 DEFAULT nextval('request_log_id_seq'::regclass) NOT NULL,
                             api varchar(200) NULL,
                             event_type varchar(100) NULL,
                             contract_number varchar(100) NULL,
                             tran_time timestamp NULL,
                             "method" varchar(20) NULL,
                             status_code varchar(50) NULL,
                             request_body varchar(10000) NULL,
                             response varchar(10000) NULL,
                             request_time timestamp NULL,
                             response_time timestamp NULL,
                             response_code varchar(100) NULL,
                             created_date timestamp DEFAULT now() NULL,
                             updated_date timestamp DEFAULT now() NULL,
                             created_user varchar(100) NULL,
                             is_delete bpchar(1) DEFAULT '0' NULL,
                             cust_id varchar(100) NULL,
                             request_params varchar(10000) NULL,
                             request_query varchar(10000) NULL,
                             request_headers varchar(10000) NULL
);
CREATE INDEX request_log_contract_number ON request_log USING btree (contract_number);
CREATE INDEX request_log_event_type ON request_log USING btree (event_type);
CREATE INDEX request_log_id ON request_log USING btree (id);
