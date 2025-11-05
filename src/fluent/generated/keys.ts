import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '12a390a7b3ba4f908513145e72ef2fae'
                    }
                    'incident-manager-page': {
                        table: 'sys_ui_page'
                        id: 'af0b808360ee447fb0b16914c439f7e6'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '772c9db97a7249098f3dd3ece72e95b9'
                    }
                    'x_hete_todolist/main': {
                        table: 'sys_ux_lib_asset'
                        id: '2d9664eeeda549d4896bb1d977fc3ea9'
                    }
                    'x_hete_todolist/main.js.map': {
                        table: 'sys_ux_lib_asset'
                        id: '7dad9a5f55d747869a5e554cc8f96859'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '1c09989225684d20b96a9073fd088989'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1e698cdcf6814fa7bfa2b48504440890'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'status'
                            value: 'on_hold'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '230ccd95930e44fb904b969ff5ea6c15'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'status'
                            value: 'in_progress'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '23bec06e860a45bc8a23db1b9c492629'
                        key: {
                            category: 'x_hete_todolist_incident'
                            prefix: 'INC'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '249764f04486476781047be914b8f8aa'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'short_description'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2d7df636f7874b83aec2d927a4b56790'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'resolved_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '37b7ee78b69f4cda96b37dbadc6e2fae'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'priority'
                            value: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3d446232610040019d8495fe6be9c022'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '4f6c665a341f4b698aaefd4b72b11543'
                        key: {
                            name: 'x_hete_todolist_incident'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '58349c6678ae4cadb96d876311b1b781'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'short_description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5b9740daada8442a9def14ce6c3f5123'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'status'
                            value: 'new'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5c543c316187400da2758cfd96ff27f4'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6008c97d637c4e51aa90fff050f978d8'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7a4f1fdfd8014f54be057c53bcb21ca4'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'status'
                            value: 'resolved'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8068e70d691547eda1a05fef4c02a5f4'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '86537ee677b6435ab38e613712440c8f'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8afb26549ba448e7af61432d3860883d'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a9cc629246cd4e56a74747e8126bb727'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'resolved_at'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b1ebace03d3241249ae93b8dbe7c7eb9'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'opened_at'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b3a2b69a76a44a94a907d4016df25553'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'priority'
                            value: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c88adb4c42134cb5b39b4e4585c04e64'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c8daf8e665444a04935379c709eedd5c'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'priority'
                            value: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dc68a8fa828b4b078d973f741b0faad9'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e4c3c022df604d6ba7b88045635a66c5'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'priority'
                            value: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e87606160fa047929028fb9ab7c4ad85'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'opened_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f425db044a4d4a0e882539e316134af0'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'fb8e793208564ac2a94961578d4867ae'
                        key: {
                            name: 'x_hete_todolist_incident'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fba4b97c9a884db6a6d64739d451cbf7'
                        key: {
                            name: 'x_hete_todolist_incident'
                            element: 'status'
                            value: 'closed'
                        }
                    },
                ]
            }
        }
    }
}
