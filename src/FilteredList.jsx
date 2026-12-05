import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

class FilteredList extends Component {
    constructor(props) {
        super(props);

        this.state = {
            search: '',
            type: 'All'
        };
    }

    onSearch = (event) => {
        this.setState({
            search: event.target.value.trim().toLowerCase()
        });
    };

    onFilter = (eventKey) => {
        this.setState({
            type: eventKey
        });
    };

    filterItem = (item) => {
        const matchesSearch = item.name
            .toLowerCase()
            .includes(this.state.search);

        const matchesType =
            this.state.type === 'All' ||
            item.type === this.state.type;

        return matchesSearch && matchesType;
    };

    render() {
        const filteredItems = this.props.items.filter(this.filterItem);
        const typeLabel = this.state.type === 'Vegetable'
            ? 'Vegetables'
            : this.state.type;

        return (
            <section
                className="filtered-list"
                aria-labelledby="produce-heading"
            >
                <h2 id="produce-heading">Produce</h2>

                <div className="filter-controls">
                    <div className="search-control">
                        <label htmlFor="produce-search">
                            Search by name
                        </label>
                        <input
                            type="search"
                            id="produce-search"
                            onChange={this.onSearch}
                        />
                    </div>

                    <DropdownButton
                        id="produce-type"
                        title={`Type: ${typeLabel}`}
                        onSelect={this.onFilter}
                    >
                        <MenuItem eventKey="All">All</MenuItem>
                        <MenuItem eventKey="Fruit">Fruit</MenuItem>
                        <MenuItem eventKey="Vegetable">
                            Vegetables
                        </MenuItem>
                    </DropdownButton>
                </div>

                <p role="status" aria-live="polite">
                    {filteredItems.length === 0
                        ? 'No matching produce.'
                        : `${filteredItems.length} items found.`}
                </p>

                <List items={filteredItems} />
            </section>
        );
    }
}

export default FilteredList;