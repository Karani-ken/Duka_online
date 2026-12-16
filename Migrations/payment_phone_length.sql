-- M-Pesa stores phone numbers in international format (2547XXXXXXXX = 12 chars),
-- which does not fit the original VARCHAR(10) column.
ALTER TABLE mpesa_payments
    ALTER COLUMN phone_number TYPE VARCHAR(15);
