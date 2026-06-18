package com.theyot.vip.dto;

import com.theyot.common.TableStatus;
import com.theyot.vip.VipTable;
import java.math.BigDecimal;

public record VipTableResponse(
        Long id,
        String label,
        int seats,
        BigDecimal minSpend,
        TableStatus status
) {
    public static VipTableResponse from(VipTable table) {
        return new VipTableResponse(
                table.getId(),
                table.getLabel(),
                table.getSeats(),
                table.getMinSpend(),
                table.getStatus()
        );
    }
}
