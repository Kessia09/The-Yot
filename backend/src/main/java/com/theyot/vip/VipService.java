package com.theyot.vip;

import com.theyot.common.BookingStatus;
import com.theyot.common.TableStatus;
import com.theyot.common.exception.ConflictException;
import com.theyot.common.exception.NotFoundException;
import com.theyot.vip.dto.VipBookingRequest;
import com.theyot.vip.dto.VipBookingResponse;
import com.theyot.vip.dto.VipTableResponse;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class VipService {

    /** Flat deposit required to hold a VIP table. */
    private static final BigDecimal DEPOSIT = new BigDecimal("250.00");

    private final VipTableRepository tableRepository;
    private final VipBookingRepository bookingRepository;

    public VipService(VipTableRepository tableRepository, VipBookingRepository bookingRepository) {
        this.tableRepository = tableRepository;
        this.bookingRepository = bookingRepository;
    }

    @Transactional(readOnly = true)
    public List<VipTableResponse> getTables() {
        return tableRepository.findAll().stream()
                .map(VipTableResponse::from)
                .toList();
    }

    @Transactional
    public VipBookingResponse book(Long userId, VipBookingRequest request) {
        VipTable table = tableRepository.findById(request.tableId())
                .orElseThrow(() -> new NotFoundException("Table not found: " + request.tableId()));

        if (table.getStatus() != TableStatus.OPEN) {
            throw new ConflictException("Table " + table.getLabel() + " is no longer available");
        }

        VipBooking booking = new VipBooking();
        booking.setUserId(userId);
        booking.setTableId(table.getId());
        booking.setPackageName(request.packageName());
        booking.setGuests(request.guests());
        booking.setDate(request.date());
        booking.setTime(request.time());
        booking.setDepositAmount(DEPOSIT);
        booking.setDepositPaid(false);
        booking.setStatus(BookingStatus.PENDING);

        // Hold the table while the deposit is settled.
        table.setStatus(TableStatus.HELD);
        tableRepository.save(table);

        return VipBookingResponse.from(bookingRepository.save(booking));
    }

    @Transactional(readOnly = true)
    public List<VipBookingResponse> getUserBookings(Long userId) {
        return bookingRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(VipBookingResponse::from)
                .toList();
    }

    /** Marks the deposit settled and confirms the booking (called after payment success). */
    @Transactional
    public VipBookingResponse confirmDeposit(Long bookingId) {
        VipBooking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new NotFoundException("Booking not found: " + bookingId));
        booking.setDepositPaid(true);
        booking.setStatus(BookingStatus.CONFIRMED);

        VipTable table = tableRepository.findById(booking.getTableId())
                .orElseThrow(() -> new NotFoundException("Table not found"));
        table.setStatus(TableStatus.RESERVED);
        tableRepository.save(table);

        return VipBookingResponse.from(bookingRepository.save(booking));
    }
}
