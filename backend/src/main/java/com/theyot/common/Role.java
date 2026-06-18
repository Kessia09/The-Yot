package com.theyot.common;

/** Application roles for RBAC. Staff roles are stored on the same User record. */
public enum Role {
    USER,
    WAITER,
    CHEF,
    BARTENDER,
    MANAGER,
    SECURITY,
    ADMIN
}
