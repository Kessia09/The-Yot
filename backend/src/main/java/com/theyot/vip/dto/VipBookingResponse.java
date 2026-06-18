package com.theyot.vip.dto;

import com.theyot.common.BookingStatus;
import com.theyot.vip.VipBooking;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;

public record VipBookingResponse(
        Long id,
        Long userId,
        Long tableId,
        String packageName,
        int guests,
        LocalDate date,
        LocalTime time,
        boolean depositPaid,
        BigDecimal depositAmount,
        BookingStatus status,
        Instant createdAt
) {
    public static VipBookingResponse from(VipBooking booking) {
        return new VipBookingResponse(
                booking.getId(),
                booking.getUserId(),
                booking.getTableId(),
                booking.getPackageName(),
                booking.getGuests(),
                booking.getDate(),
                booking.getTime(),
                booking.isDepositPaid(),
                booking.getDepositAmount(),
                booking.getStatus(),
                booking.getCreatedAt()
        );
    }
}
