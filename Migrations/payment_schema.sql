
CREATE TABLE mpesa_payments(
payment_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
amount NUMERIC(12, 2) NOT NULL,
reference VARCHAR(255),
orderid UUID,
phone_number VARCHAR(15),
checkoutRequestid VARCHAR(255),
status VARCHAR(20),
created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),

FOREIGN KEY(orderid) REFERENCES orders(orderid)
);